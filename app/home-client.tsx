"use client"
import { useState, useEffect } from "react"
import { AnimatePresence, useReducedMotion } from "framer-motion"
import Preloader from "@/app/components/Preloader"
import type { Locale } from "@/lib/locale"
import Projects from "@/app/components/Main/projects"
import Footer from "@/app/components/Footer"
import Hero from "@/app/components/Main/Hero"
import Tools from "@/app/components/Tools"
import Experience from "@/app/components/Main/Experience"
import Script from "next/script"
import Skills from "./components/Main/Skills"

let hasVisitedHome = false

export default function Home({ locale }: { locale: Locale }) {
	const reducedMotion = useReducedMotion()
	const [isLoading, setIsLoading] = useState(!hasVisitedHome)

	useEffect(() => {
		if (hasVisitedHome && !isLoading) return
		if (window.location.hash || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setIsLoading(false)
			return
		}
		hasVisitedHome = true
		const timer = window.setTimeout(() => {
			setIsLoading(false)
		}, 2000)
		return () => window.clearTimeout(timer)
	}, [reducedMotion, isLoading])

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

			<main>
				<>
					<AnimatePresence mode="wait">{isLoading && <Preloader locale={locale} />}</AnimatePresence>
				</>
				<div className="overflow-clip bg-gradient-to-tl from-black via-zinc-600/20 to-black">
					<div className="flex flex-col items-center">
						<div className="">
							<Hero locale={locale} />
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
