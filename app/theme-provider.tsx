"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"
import { usePathname } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { barePath } from "@/lib/locale"

const nativeDemos = new Set([
  "/projects/anime-character", "/projects/color-palette", "/projects/crypto-tracker",
  "/projects/habit-tracker", "/projects/music-player", "/projects/todo-list", "/projects/weather",
])

export function ThemeProvider({ children }: ThemeProviderProps) {
  // The root owns theme and scrolling. Keep legacy nested wrappers inert.
  return <>{children}</>
}

export function SiteMotion({ children }: { children: ReactNode }) {
  const path = barePath(usePathname() ?? "/")
  useEffect(() => {
    const editorial = path === "/" || /^\/(?:projects|blog)(?:\/|$)/.test(path) && !nativeDemos.has(path)
    if (!editorial) return
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const pointer = window.matchMedia("(any-pointer: fine)")
    let dispose: (() => void) | undefined
    let generation = 0

    async function apply() {
      const current = ++generation
      dispose?.()
      dispose = undefined
      if (preference.matches || !pointer.matches) return
      // Only editorial views with a fine pointer need the wheel smoother.
      const { default: Lenis } = await import("lenis")
      if (current !== generation || preference.matches || !pointer.matches) return
      const lenis = new Lenis()
      let frame = 0
      let previous: number | undefined
      let clock = 1
      lenis.raf(clock)

      function advance(time: number) {
        frame = 0
        if (document.hidden) { previous = undefined; return }
        // Exclude idle/tab-hidden time from the easing so the first frame never jumps.
        clock += previous === undefined ? 1000 / 60 : Math.min(time - previous, 40)
        previous = time
        lenis.raf(clock)
        if (lenis.isScrolling === "smooth") frame = requestAnimationFrame(advance)
        else previous = undefined
      }

      function wake() {
        if (!frame && !document.hidden) frame = requestAnimationFrame(advance)
      }

      const unsubscribe = lenis.on("virtual-scroll", ({ deltaY, event }: { deltaY: number; event: WheelEvent | TouchEvent }) => {
        if (event.type === "wheel" && !event.ctrlKey && deltaY) wake()
      })

      function visibility() {
        if (document.hidden) {
          cancelAnimationFrame(frame)
          frame = 0
          previous = undefined
        } else if (lenis.isScrolling === "smooth") {
          wake()
        }
      }

      document.addEventListener("visibilitychange", visibility)
      dispose = () => {
        unsubscribe()
        document.removeEventListener("visibilitychange", visibility)
        cancelAnimationFrame(frame)
        lenis.destroy()
      }
    }

    const setup = () => { void apply().catch(() => { /* Keep native scrolling on failure. */ }) }
    setup()
    preference.addEventListener("change", setup)
    pointer.addEventListener("change", setup)
    return () => {
      generation++
      dispose?.()
      preference.removeEventListener("change", setup)
      pointer.removeEventListener("change", setup)
    }
  }, [path])
  return <NextThemesProvider attribute="class" forcedTheme="dark" enableSystem={false} defaultTheme="dark">{children}</NextThemesProvider>
}
