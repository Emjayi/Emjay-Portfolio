"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Shuffle } from "lucide-react"
import Link from "next/link"
import { barePath, localPath, type Locale } from "@/lib/locale"
import { usePathname } from "next/navigation"
import Footer from "@/app/components/Footer"
import { LanguageSwitcher } from "../../language-switcher"
import { useSectionScroll } from "@/app/theme-provider"
import { LightField } from "./LightField"
import Magnetic from "@/app/common/Magnetic"
import Particles from "../../particles"
import { heroMixCount, heroPalette, newHeroSeed } from "@/lib/hero-mix"
import styles from "./entrance.module.css"

const Remix = createContext<() => void>(() => {})

export function PortfolioScene({ children, initialSeed }: { children: ReactNode; initialSeed: number | null }) {
  const home = barePath(usePathname() ?? "/") === "/"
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
        {home && <LightField mix={mix} seed={seed} />}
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
      <Footer locale={locale} />
    </div>
  )
}

function PortfolioHeader({ locale, section }: { locale: Locale; section?: Section }) {
  const fa = locale === "fa"
  const jump = useSectionScroll()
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
        <Magnetic spring>
          <Link href={localPath("/projects", locale)} aria-current={section === "projects" ? "location" : undefined}>
            {fa ? "پروژه‌ها" : "Projects"}
          </Link>
        </Magnetic>
        <Magnetic spring>
          <Link href={localPath("/tools", locale)} aria-current={section === "tools" ? "location" : undefined}>
            {fa ? "ابزارها" : "Tools"}
          </Link>
        </Magnetic>
        <Magnetic spring>
          <Link href={localPath("/skills", locale)} aria-current={section === "skills" ? "location" : undefined}>
            {fa ? "مهارت‌ها" : "Skills"}
          </Link>
        </Magnetic>
        <Magnetic spring>
          <Link href={localPath("/blog", locale)} aria-current={section === "blog" ? "location" : undefined}>
            {fa ? "وبلاگ" : "Blog"}
          </Link>
        </Magnetic>
        <Magnetic spring>
          <Link href={localPath("/about", locale)} aria-current={section === "about" ? "page" : undefined}>
            {fa ? "دربارهٔ من" : "About"}
          </Link>
        </Magnetic>
      </nav>
      <div className={styles.actions}>
        <LanguageSwitcher className={styles.language} />
        <Magnetic spring>
          <Link
            className={styles.contact}
            href="#contacts"
            onClick={event => {
              jump(event)
              if (event.defaultPrevented) document.getElementById("contacts")?.focus({ preventScroll: true })
            }}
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

  const scene = useRef<HTMLElement>(null)
  const [starsReady, setStarsReady] = useState(false)
  useEffect(() => {
    const element = scene.current
    if (!element || starsReady || entry === "pending") return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let timer = 0
    function schedule() {
      clearTimeout(timer)
      if (reduced.matches || !element) return
      timer = window.setTimeout(() => {
        const rect = element.getBoundingClientRect()
        if (rect.bottom > 24 && rect.top < innerHeight - 24) setStarsReady(true)
      }, entry === "return" ? 180 : 0)
    }
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([item]) => { if (item.isIntersecting) schedule(); else clearTimeout(timer) })
      : undefined
    if (observer) observer.observe(element)
    else schedule()
    reduced.addEventListener("change", schedule)
    return () => { observer?.disconnect(); clearTimeout(timer); reduced.removeEventListener("change", schedule) }
  }, [entry, starsReady])

  return (
    <section ref={scene} id="home" className={styles.hero} data-entry={entry}>
      {starsReady && <Particles className={styles.heroStars} quantity={54} />}
      <PortfolioHeader locale={locale} />

      <div className={styles.center}>
        <h1 dir="ltr" aria-label={fa ? "محمدجواد سپاهی | Emjay" : "Emjay Sepahi"}
          className={`z-10 font-tel text-6xl text-transparent bg-white font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text ${styles.classicTitle}`}>
          <span className="linear-wipe-fir lowercase">E</span><span>M</span><span>J</span><span>A</span><span>Y</span>
        </h1>
        <div className={styles.classicVerbs}>
          <span className={styles.classicDesign}><span className="linear-wipe-sec">{fa ? "طراحی" : "Design."}</span></span>
          <span className={styles.classicDevelop}><span className="linear-wipe-thr">{fa ? "توسعه" : "Develop."}</span></span>
          <span className={styles.classicCreate}><span className="linear-wipe-for">{fa ? "پیاده سازی" : "Create."}</span></span>
        </div>
        <p className={styles.classicTagline}>{fa ? "ساده قشنگ تره" : "Keep it simple."}</p>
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
