"use client"

import { useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { barePath, localPath, type Locale } from "@/lib/locale"
import { useSectionScroll } from "@/app/theme-provider"
import styles from "./mobile-portfolio-nav.module.css"

const links = [
  ["/projects", "Projects", "پروژه‌ها"], ["/tools", "Tools", "ابزارها"],
  ["/skills", "Skills", "Skills"], ["/blog", "Blog", "وبلاگ"],
  ["/about", "About", "دربارهٔ من"],
] as const

export function MobilePortfolioNav({ locale }: { locale: Locale }) {
  const pathname = barePath(usePathname() || "/")
  const home = pathname === "/"
  const fa = locale === "fa"
  const dock = useRef<HTMLElement>(null)
  const jump = useSectionScroll()

  useLayoutEffect(() => {
    const nav = dock.current
    if (!nav || !home) return
    const marker = document.getElementById("hero-nav-anchor")
    if (!marker) return
    const small = matchMedia("(max-width: 800px)")
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const native = CSS.supports("animation-timeline: scroll()") && CSS.supports("animation-range: 0px 164px")
    let frame = 0
    const fallback = () => {
      // Browsers without scroll-driven animations only react to the threshold.
      const pinned = reduced.matches ? scrollY > 0 : scrollY >= 58
      nav.toggleAttribute("data-pinned", pinned)
    }
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (!small.matches) return
        const rect = marker.getBoundingClientRect()
        // offsetTop is unaffected by the dock’s scroll-linked transform.
        nav.style.setProperty("--dock-travel", `${rect.top + scrollY - nav.offsetTop}px`)
        nav.setAttribute("data-ready", "")
        if (!native || reduced.matches) fallback()
      })
    }
    const scroll = () => { if (!native || reduced.matches) fallback() }
    const observer = new ResizeObserver(measure)
    if (marker.parentElement) observer.observe(marker.parentElement)
    observer.observe(nav)
    window.addEventListener("resize", measure)
    window.addEventListener("pageshow", measure)
    window.addEventListener("scroll", scroll, { passive: true })
    small.addEventListener("change", measure)
    reduced.addEventListener("change", measure)
    // Measure before the first visible mobile frame.
    if (small.matches) {
      nav.style.setProperty("--dock-travel", `${marker.getBoundingClientRect().top + scrollY - nav.offsetTop}px`)
      nav.setAttribute("data-ready", "")
      if (!native || reduced.matches) fallback()
    }
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("resize", measure)
      window.removeEventListener("pageshow", measure)
      window.removeEventListener("scroll", scroll)
      small.removeEventListener("change", measure)
      reduced.removeEventListener("change", measure)
      nav.removeAttribute("data-ready")
      nav.removeAttribute("data-pinned")
      nav.style.removeProperty("--dock-travel")
    }
  }, [home])

  return <nav ref={dock} className={styles.dock} data-mobile-nav data-home={home || undefined}
    aria-label={fa ? "منوی اصلی" : "Main navigation"}>
    {links.map(([href,en,translated]) => <Link key={href} href={localPath(href,locale)} prefetch={false}
      aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}
      lang={href === "/skills" ? "en" : undefined}>{fa ? translated : en}</Link>)}
    <a href="#contacts" onClick={event => {
      const target = document.getElementById("contacts")
      if (!target) {
        event.preventDefault()
        window.location.assign(`${localPath("/", locale)}#contacts`)
        return
      }
      jump(event)
      if (event.defaultPrevented) target.focus({ preventScroll: true })
    }}>{fa ? "تماس" : "Contact"}</a>
  </nav>
}
