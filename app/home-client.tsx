"use client"
import { useEffect, useRef, useState } from "react"
import type { Locale } from "@/lib/locale"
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
    // In-page navigation is still protected if session storage is unavailable.
  }
  return true
}

export default function Home({ locale }: { locale: Locale }) {
	const [entry, setEntry] = useState<HomeEntry>("pending")
	const chosen = useRef<"first" | "return">()
	const [introRevealed, setIntroRevealed] = useState(false)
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
						jobTitle: locale === "fa" ? "توسعه‌دهندهٔ فول‌استک و طراح محصول" : "Full-Stack Developer & Product Designer",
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
			<main>
				<div className="overflow-clip bg-gradient-to-tl from-black via-zinc-600/20 to-black">
					<div className="flex flex-col items-center">
						<div className="">
							<Hero locale={locale} entry={entry === "first" && !introRevealed ? "pending" : entry} />
						</div>
						<div id="skills" className="h-[1600px] mb-16">
							<div className="sticky top-6 md:top-24">
								<h2 className="text-xl font-bold text-center max-w-5xl leading-relaxed">
									{locale === "fa" ? "ابزارهایی که با آن‌ها کار می‌کنم" : "My toolkit"}
								</h2>
								<Skills />
							</div>
						</div>
					</div>
					<Projects locale={locale} />
					<Tools locale={locale} />
					<Experience locale={locale} />
				</div>
			</main>
			<Footer locale={locale} />
		</>
	)
}
