"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"
import { usePathname } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { barePath } from "@/lib/locale"

export function ThemeProvider({ children }: ThemeProviderProps) {
  return <>{children}</>
}

// Wheel, touch and keyboard scrolling stay with the browser. This passive
// home-only signal pauses decorative painting, never the scroll itself.
function HomeScrollActivity() {
  const path = barePath(usePathname() ?? "/")
  useEffect(() => {
    if (path !== "/") return
    const root = document.documentElement
    let timer = 0
    let scrolling = false

    function setScrolling(value: boolean) {
      if (scrolling === value) return
      scrolling = value
      root.toggleAttribute("data-page-scrolling", value)
      document.dispatchEvent(new Event("portfolio:scrollstate"))
    }

    function onScroll() {
      setScrolling(true)
      clearTimeout(timer)
      timer = window.setTimeout(() => setScrolling(false), 140)
    }

    function onWheel(event: WheelEvent) {
      if (!event.ctrlKey && event.deltaY) onScroll()
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("wheel", onWheel, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("wheel", onWheel)
      clearTimeout(timer)
      setScrolling(false)
    }
  }, [path])
  return null
}

export function SiteMotion({ children }: { children: ReactNode }) {
  return <NextThemesProvider attribute="class" forcedTheme="dark" enableSystem={false} defaultTheme="dark">
    <HomeScrollActivity />{children}
  </NextThemesProvider>
}
