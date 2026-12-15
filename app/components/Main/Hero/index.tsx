"use client"

import { createContext, useCallback, useContext, useState, type CSSProperties, type ReactNode } from "react"
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Shuffle } from "lucide-react"
import Link from "next/link"
import { localPath, type Locale } from "@/lib/locale"
import { LanguageSwitcher } from "../../language-switcher"
import { useSectionScroll } from "@/app/theme-provider"
import { LightField } from "./LightField"
import Magnetic from "@/app/common/Magnetic"
import { heroMixCount, heroPalette, newHeroSeed } from "@/lib/hero-mix"
import styles from "./entrance.module.css"

const Remix = createContext<() => void>(() => {})

export function PortfolioScene({ children, initialSeed }: { children: ReactNode; initialSeed: number | null }) {
  const [{ mix, seed }, setScene] = useState(() => ({ mix: (initialSeed ?? 0) % heroMixCount, seed: initialSeed }))
  const remix = useCallback(() => {
    const nextSeed = newHeroSeed()
    setScene(({ mix: current }) => {
      const pick = nextSeed % (heroMixCount - 1)
      return { mix: pick >= current ? pick + 1 : pick, seed: nextSeed }
    })
  }, [])
  const colors = seed === null ? undefined : heroPalette(mix, seed)
  const style = colors ? ({ "--left": colors[0], "--right": colors[1] } as CSSProperties) : undefined
  return (
    <Remix.Provider value={remix}>
      <div className={styles.scene} data-mix={mix} style={style}>
        <LightField mix={mix} seed={seed} />
        {children}
      </div>
    </Remix.Provider>
  )
}

type Section = "projects" | "tools" | "blog" | "about" | "skills"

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
      <Magnetic>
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
      </Magnetic>
      <nav aria-label={fa ? "منوی اصلی" : "Main navigation"}>
        <Magnetic>
          <Link href={localPath("/projects", locale)} aria-current={section === "projects" ? "location" : undefined}>
            {fa ? "پروژه‌ها" : "Projects"}
          </Link>
        </Magnetic>
        <Magnetic>
          <Link href={localPath("/tools", locale)} aria-current={section === "tools" ? "location" : undefined}>
            {fa ? "ابزارها" : "Tools"}
          </Link>
        </Magnetic>
        <Magnetic>
          <Link href={localPath("/skills", locale)} aria-current={section === "skills" ? "location" : undefined}>
            {fa ? "مهارت‌ها" : "Skills"}
          </Link>
        </Magnetic>
        <Magnetic>
          <Link href={localPath("/blog", locale)} aria-current={section === "blog" ? "location" : undefined}>
            {fa ? "وبلاگ" : "Blog"}
          </Link>
        </Magnetic>
        {section === "about" && <Magnetic><Link href={localPath("/about", locale)} aria-current="page">{fa ? "دربارهٔ من" : "About"}</Link></Magnetic>}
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
        <Magnetic>
          <Link
            className={styles.contact}
            href={section ? localPath("/", locale) + "#contacts" : "#contacts"}
            onClick={section ? undefined : jump}
          >
            {fa ? "تماس" : "Contact"} <ArrowUpRight size={16} aria-hidden />
          </Link>
        </Magnetic>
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
        <h1 className={`font-display ${styles.wordmark}`} dir="ltr" aria-label={fa ? "محمدجواد سپاهی | Emjay" : "Emjay Sepahi"}>
          {"eMJAY".split("").map((glyph, i) => (
            <span key={glyph} className={styles.glyph} aria-hidden="true" style={{ "--glyph-delay": `${[22, 105, 190, 265, 345][i]}ms` } as CSSProperties}>
              <span className={styles.letter}>{glyph}</span>
            </span>
          ))}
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
