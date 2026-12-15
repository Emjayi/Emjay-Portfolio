"use client"
import { useEffect, useRef, useState } from "react"
import type { Locale } from "@/lib/locale"
import "./portfolio.css"
import Projects from "@/app/components/Main/projects"
import Footer from "@/app/components/Footer"
import Hero from "@/app/components/Main/Hero"
import Tools from "@/app/components/Tools"
import Experience from "@/app/components/Main/Experience"
import Script from "next/script"
import Skills from "./components/Main/Skills"

let startedInDocument = false
type HomeEntry = "pending" | "first" | "return"

function claimIntro(): boolean {
  if (startedInDocument || window.location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return false
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
  if (navigation?.type === "back_forward") return false
  startedInDocument = true
  // On a slow hydration the SSR fallback is already visible; do not hide it again.
  const firstPaint = performance.getEntriesByName("first-contentful-paint")[0]
  return !firstPaint || performance.now() - firstPaint.startTime < 750
}

export default function Home({ locale }: { locale: Locale }) {
  const [entry, setEntry] = useState<HomeEntry>(() => startedInDocument ? "return" : "pending")
  const chosen = useRef<"first" | "return">()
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

      <main className="portfolio">
        <Hero locale={locale} entry={entry} />
        <div className="portfolio-content">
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
