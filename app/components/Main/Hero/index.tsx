"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Shuffle } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { localPath, type Locale } from "@/lib/locale"
import { LanguageSwitcher } from "../../language-switcher"
import { useSectionScroll } from "@/app/theme-provider"
import { LightField } from "./LightField"
import styles from "./entrance.module.css"

const storageKey = "emjay-light-mix"
const mixCount = 4
const Remix = createContext<() => void>(() => {})

export function PortfolioScene({ children }: { children: ReactNode }) {
  const [mix, setMix] = useState(0)
  const pathname = usePathname()
  const currentMix = useRef(0)
  const loaded = useRef(false)
  const visitedHome = useRef(false)

  const applyMix = useCallback((next: number) => {
    currentMix.current = next
    setMix(next)
    try {
      sessionStorage.setItem(storageKey, String(next))
    } catch {
      // Remix still works when storage is unavailable.
    }
  }, [])

  useEffect(() => {
    let previous: number | null = null
    if (!loaded.current) {
      loaded.current = true
      try {
        const saved = sessionStorage.getItem(storageKey)
        const value = saved === null ? Number.NaN : Number(saved)
        if (Number.isInteger(value) && value >= 0 && value < mixCount) {
          previous = value
          currentMix.current = value
        }
      } catch {
        // Use the default palette until the first homepage visit.
      }
    } else {
      previous = currentMix.current
    }

    if (!visitedHome.current && (pathname === "/" || pathname === "/fa")) {
      visitedHome.current = true
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
      if (navigation?.type !== "back_forward") {
        // Sample the existing designs, excluding the last one so a fresh visit visibly changes.
        const pick = Math.floor(Math.random() * (previous === null ? mixCount : mixCount - 1))
        applyMix(previous !== null && pick >= previous ? pick + 1 : pick)
        return
      }
    }
    setMix(currentMix.current)
  }, [applyMix, pathname])

  const remix = useCallback(() => {
    applyMix((currentMix.current + 1) % mixCount)
  }, [applyMix])
  return (
    <Remix.Provider value={remix}>
      <div className={styles.scene} data-mix={mix}>
        <LightField mix={mix} />
        {children}
      </div>
    </Remix.Provider>
  )
}

type Section = "projects" | "tools" | "blog" | "about"

export function PortfolioPage({
  locale,
  section,
  children,
}: {
  locale: Locale
  section: Section
  children: ReactNode
}) {
  return (
    <div className={styles.interior}>
      <PortfolioHeader locale={locale} section={section} />
      {children}
    </div>
  )
}

function PortfolioHeader({ locale, section }: { locale: Locale; section?: Section }) {
  const fa = locale === "fa"
  const jump = useSectionScroll()
  const remix = useContext(Remix)
  return (
    <header className={styles.header}>
      <Link
        className={styles.brand}
        href={section ? localPath("/", locale) : "#home"}
        onClick={section ? undefined : jump}
      >
        <span aria-hidden="true" className="font-display">
          e
        </span>
        {fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}
      </Link>
      <nav aria-label={fa ? "منوی اصلی" : "Main navigation"}>
        <Link href={localPath("/projects", locale)} aria-current={section === "projects" ? "location" : undefined}>
          {fa ? "پروژه‌ها" : "Projects"}
        </Link>
        <Link href={localPath("/tools", locale)} aria-current={section === "tools" ? "location" : undefined}>
          {fa ? "ابزارها" : "Tools"}
        </Link>
        <Link href={localPath("/blog", locale)} aria-current={section === "blog" ? "location" : undefined}>
          {fa ? "وبلاگ" : "Blog"}
        </Link>
        {section === "about" && <Link href={localPath("/about", locale)} aria-current="page">{fa ? "دربارهٔ من" : "About"}</Link>}
      </nav>
      <div className={styles.actions}>
        {section && (
          <button
            className={styles.shuffle}
            type="button"
            onClick={remix}
            aria-label={fa ? "تغییر طرح" : "Remix"}
            title={fa ? "تغییر طرح" : "Remix"}
          >
            <Shuffle size={17} aria-hidden />
          </button>
        )}
        <LanguageSwitcher className={styles.language} />
        <Link
          className={styles.contact}
          href={section ? localPath("/", locale) + "#contacts" : "#contacts"}
          onClick={section ? undefined : jump}
        >
          {fa ? "تماس" : "Contact"} <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
    </header>
  )
}

export default function Hero({ locale, entry }: { locale: Locale; entry: "pending" | "first" | "return" }) {
  const fa = locale === "fa"
  const jump = useSectionScroll()
  const remix = useContext(Remix)

  return (
    <section id="home" className={styles.hero} data-entry={entry}>
      <PortfolioHeader locale={locale} />

      <div className={styles.center}>
        <h1 className="font-display" dir="ltr" aria-label={fa ? "محمدجواد سپاهی | Emjay" : "Emjay Sepahi"}>
          <span>e</span>
          <span>M</span>
          <span>J</span>
          <span>A</span>
          <span>Y</span>
        </h1>
        <p>{fa ? "توسعه‌دهنده فول‌استک و طراح محصول" : "Full-stack developer & product designer"}</p>
        <div className={styles.heroCtas}>
          <a href="#projects" className={styles.work} onClick={jump}>
            {fa ? "مشاهده پروژه‌ها" : "Explore work"} <ArrowDown size={17} aria-hidden />
          </a>
          <Link href={localPath("/about", locale)} className={styles.about} prefetch={false}>
            {fa ? "دربارهٔ من و رزومه" : "About & CV"} <ArrowUpRight size={17} aria-hidden />
          </Link>
        </div>
      </div>

      <div className={styles.base}>
        <div className={styles.social}>
          <a href="https://github.com/Emjayi/" aria-label="GitHub">
            <Github size={19} />
          </a>
          <a href="https://www.linkedin.com/in/emjayi/" aria-label="LinkedIn">
            <Linkedin size={19} />
          </a>
          <a href="https://www.instagram.com/emjayi_/" aria-label="Instagram">
            <Instagram size={19} />
          </a>
        </div>
        <button type="button" className={styles.remix} onClick={remix}>
          <Shuffle size={16} aria-hidden />
          {fa ? "تغییر طرح" : "Remix"}
          <span aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
