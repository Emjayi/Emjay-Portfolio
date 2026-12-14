"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"
import { usePathname } from "next/navigation"
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type MouseEvent,
  type ComponentProps,
  type ReactNode,
} from "react"
import { barePath } from "@/lib/locale"

export function ThemeProvider({ children }: ThemeProviderProps) {
  return <>{children}</>
}

type ScrollToSection = (target: HTMLElement) => void
const SectionScroll = createContext<{ current?: ScrollToSection }>({})

export function useSectionScroll() {
  const scroller = useContext(SectionScroll)
  return (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return
    const target = document.getElementById(event.currentTarget.hash.slice(1))
    if (!target) return
    event.preventDefault()
    if (scroller.current) scroller.current(target)
    else target.scrollIntoView({ behavior: "smooth" })
  }
}

export function SectionLink(props: ComponentProps<"a">) {
  const jump = useSectionScroll()
  return <a {...props} onClick={jump} />
}

function SmoothWheel({ children }: { children: ReactNode }) {
  const scroller = useRef<ScrollToSection>()
  const path = usePathname()
  useEffect(() => {
    const enabled = matchMedia("(prefers-reduced-motion: no-preference)")
    let dispose: (() => void) | undefined
    let generation = 0

    async function configure() {
      const current = ++generation
      dispose?.()
      dispose = undefined
      if (!enabled.matches) return
      const { default: Lenis } = await import("lenis")
      if (current !== generation) return

      let frame = 0
      const lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 1.15,
        syncTouch: false,
        prevent: (node) =>
          node.matches(
            'textarea,select,dialog,[role="dialog"],[contenteditable],[data-radix-scroll-area-viewport],.overflow-y-auto,.overflow-auto,.overflow-y-scroll',
          ),
        virtualScroll: ({ event, deltaY }) => {
          if (event.type === "touchstart") interrupt()
          if (event.type !== "wheel" || event.ctrlKey || !deltaY || event.defaultPrevented) return false
          wake()
          return true
        },
      })
      // Advance only during gestures. Bound the time step after a long frame
      // so Chrome cannot apply an entire missed glide in one visible jump.
      let previous = 0
      let clock = 1
      lenis.raf(clock)
      function wake() {
        if (frame) return
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
      function tick(time: number) {
        clock += Math.max(0, Math.min(time - previous, 32))
        previous = time
        lenis.raf(clock)
        frame = lenis.isScrolling === "smooth" ? requestAnimationFrame(tick) : 0
      }
      function interrupt() {
        if (frame) {
          cancelAnimationFrame(frame)
          frame = 0
          lenis.stop()
          lenis.start()
        }
      }
      scroller.current = (target) => {
        interrupt()
        wake()
        const top = target.getBoundingClientRect().top
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
        lenis.scrollTo(window.scrollY + top - margin, {
          duration: Math.min(1.55, 0.7 + Math.abs(top) / 6000),
          easing: (t) => 1 - (1 - t) ** 4,
        })
      }
      window.addEventListener("pointerdown", interrupt, true)
      window.addEventListener("keydown", interrupt)
      dispose = () => {
        scroller.current = undefined
        window.removeEventListener("pointerdown", interrupt, true)
        window.removeEventListener("keydown", interrupt)
        cancelAnimationFrame(frame)
        lenis.destroy()
      }
    }
    configure()
    enabled.addEventListener("change", configure)
    return () => {
      generation++
      enabled.removeEventListener("change", configure)
      dispose?.()
    }
  }, [path])
  return <SectionScroll.Provider value={scroller}>{children}</SectionScroll.Provider>
}

// Pause the homepage spotlight and footer canvas during scroll. The silk stays in motion.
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
  return (
    <NextThemesProvider attribute="class" forcedTheme="dark" enableSystem={false} defaultTheme="dark">
      <SmoothWheel>
        <HomeScrollActivity />
        {children}
      </SmoothWheel>
    </NextThemesProvider>
  )
}
