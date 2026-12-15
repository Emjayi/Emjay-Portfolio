"use client"
import { useEffect, useRef, useState } from "react"
import { barePath, type Locale } from "@/lib/locale"
import "./portfolio.css"
import Projects from "@/app/components/Main/projects"
import Footer from "@/app/components/Footer"
import Hero from "@/app/components/Main/Hero"
import Tools from "@/app/components/Tools"
import Experience from "@/app/components/Main/Experience"
import Script from "next/script"
import Preloader from "@/app/components/Preloader"
import Skills from "./components/Main/Skills"

const INTRO_KEY = "emjayi-home-intro-v1"
let startedInDocument = false
let homeMountedInDocument = false
type HomeEntry = "pending" | "first" | "return"

function claimIntro(): boolean {
  if (startedInDocument || window.location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return false
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  if (navigation?.type === "back_forward") return false
  startedInDocument = true
  try {
    if (sessionStorage.getItem(INTRO_KEY)) return false
    sessionStorage.setItem(INTRO_KEY, "1")
  } catch {
    // Module state still prevents a replay on in-page Back navigation.
  }
  return true
}

function useHomeReturnMotion(root: { current: HTMLElement | null }) {
  const shouldRise = useRef<boolean>()
  useEffect(() => {
    const node = root.current
    if (!node) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const start = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
    const arrivedFromInterior = start ? barePath(new URL(start.name).pathname) !== "/" : false
    shouldRise.current ??= homeMountedInDocument || arrivedFromInterior || start?.type === "back_forward"
    homeMountedInDocument = true
    let frame = 0
    let settle = 0
    let animations: Animation[] = []

    function clear() {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(settle)
      animations.forEach(animation => animation.cancel())
      animations = []
    }
    function rise() {
      clear()
      if (reduced.matches || document.hidden || !node?.animate) return
      // Give native Back restoration a frame before measuring. Animate only
      // the actual cards/sections in view, not the whole long home document.
      frame = requestAnimationFrame(() => {
        settle = requestAnimationFrame(() => {
          const inView = (element: Element) => {
            const rect = element.getBoundingClientRect()
            return rect.height > 4 && rect.height <= innerHeight * 1.28 && rect.bottom > 0 && rect.top < innerHeight
          }
          const hero = node.querySelector<HTMLElement>("#home")
          const heroCenter = hero?.querySelector<HTMLElement>("h1")?.parentElement
          const elements = hero && heroCenter && inView(heroCenter) && scrollY < 50 ? [heroCenter] :
            [...node.querySelectorAll<HTMLElement>(".portfolio-content :is(article, h2, #experiences > div, .portfolio-content > section > a)")]
              .filter(inView).filter((element, _, all) => !all.some(other => other !== element && other.contains(element))).slice(0, 10)
          animations = elements.map(element => {
            const animation = element.animate([
              { opacity: .69, translate: "0 12px" },
              { opacity: 1, translate: "0 0" },
            ], { duration: 340, easing: "cubic-bezier(.22,1,.36,1)" })
            animation.id = "portfolio-home-return"
            return animation
          })
        })
      })
    }
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) rise() }
    const onMotionPreference = () => { if (reduced.matches) clear() }
    if (shouldRise.current) rise()
    window.addEventListener("pageshow", onPageShow)
    reduced.addEventListener("change", onMotionPreference)
    return () => {
      clear()
      window.removeEventListener("pageshow", onPageShow)
      reduced.removeEventListener("change", onMotionPreference)
    }
  }, [root])
}

export default function Home({ locale }: { locale: Locale }) {
  const [entry, setEntry] = useState<HomeEntry>(() => startedInDocument ? "return" : "pending")
  const chosen = useRef<"first" | "return">()
  const [introRevealed, setIntroRevealed] = useState(false)
  const root = useRef<HTMLElement>(null)
  useHomeReturnMotion(root)
  useEffect(() => {
    chosen.current ??= claimIntro() ? "first" : "return"
    setEntry(chosen.current)
  }, [])
  return (
    <>
      <Script
        id="structured-data-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Emjay Sepahi",
            alternateName: "محمدجواد سپاهی",
            url: "https://www.emjayi.ir",
            jobTitle:
              locale === "fa" ? "توسعه‌دهندهٔ فول‌استک و طراح محصول" : "Full-Stack Developer & Product Designer",
            knowsAbout: ["Web Development", "UI/UX Design", "JavaScript", "React", "Next.js"],
            sameAs: [
              "https://github.com/Emjayi/",
              "https://www.linkedin.com/in/emjayi/",
              "https://x.com/emjayi_/",
              "https://www.instagram.com/emjayi_/",
              "https://discordapp.com/users/652215998476320787/",
            ],
          }),
        }}
      />

      {entry === "first" && <Preloader locale={locale} onReveal={setIntroRevealed} />}
      <main className="portfolio" ref={root}>
        <Hero locale={locale} entry={entry === "first" && !introRevealed ? "pending" : entry} />
        <div className="portfolio-content" data-home-exit-piece="">
          <Projects locale={locale} />
          <div id="skills" className="mx-auto max-w-5xl">
            <div className="relative">
              <h2 className="text-xl font-bold text-center max-w-5xl leading-relaxed">
                {locale === "fa" ? "ابزارهایی که با آن‌ها کار می‌کنم" : "My toolkit"}
              </h2>
              <Skills />
            </div>
          </div>
          <Tools locale={locale} />
          <Experience locale={locale} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
