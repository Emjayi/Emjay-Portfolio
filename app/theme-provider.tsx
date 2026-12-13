"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"
import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"

export function ThemeProvider({ children }: ThemeProviderProps) {
  // The root owns theme and scrolling. Keep legacy nested wrappers inert.
  return <>{children}</>
}

export function SiteMotion({ children }: { children: ReactNode }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    let dispose: (() => void) | undefined
    function apply() {
      dispose?.()
      dispose = undefined
      if (preference.matches) return
      const lenis = new Lenis()
      let frame = 0
      function raf(time: number) {
        lenis.raf(time)
        frame = requestAnimationFrame(raf)
      }
      frame = requestAnimationFrame(raf)
      dispose = () => { cancelAnimationFrame(frame); lenis.destroy() }
    }
    apply()
    preference.addEventListener("change", apply)
    return () => { dispose?.(); preference.removeEventListener("change", apply) }
  }, [])
  return <NextThemesProvider attribute="class" forcedTheme="dark" enableSystem={false} defaultTheme="dark">{children}</NextThemesProvider>
}
