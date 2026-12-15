"use client"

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
  const jump = useSectionScroll()

  return <div className={styles.dock} data-mobile-dock>
    <Link className={styles.brand} data-dock-brand href={home ? "#home" : localPath("/", locale)}
      prefetch={false} onClick={home ? jump : undefined}>
      <span className="font-display" aria-hidden="true">e</span>
      {fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}
    </Link>
    <nav className={styles.links} data-mobile-nav aria-label={fa ? "منوی اصلی" : "Main navigation"}>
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
  </div>
}
