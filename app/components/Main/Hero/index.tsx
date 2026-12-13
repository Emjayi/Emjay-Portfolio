"use client"

import { useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import Particles from "../../particles"
import Magnetic from "@/app/common/Magnetic"
import { localPath, type Locale } from "@/lib/locale"
import Link from "next/link"
import { BackgroundLines } from "../../ui/background-lines"
import styles from "./entrance.module.css"

const navigation = [
	{ en: "Projects", fa: "پروژه‌ها", href: "#projects" },
	{ en: "Tools", fa: "ابزارها", href: "/tools" },
	{ en: "Blog", fa: "وبلاگ", href: "/blog" },
	{ en: "Contact", fa: "تماس", href: "#contacts" },
]

export default function Hero({ locale, entry }: { locale: Locale; entry: "pending" | "first" | "return" }) {
	const fa = locale === "fa"
	const reducedMotion = useReducedMotion()
	const heroRef = useRef<HTMLElement>(null)
	const [decorReady, setDecorReady] = useState(false)
	useEffect(() => {
		const hero = heroRef.current
		if (!hero || entry === "pending" || reducedMotion || decorReady) return
		let timer = 0
		const schedule = () => {
			clearTimeout(timer)
			timer = window.setTimeout(() => {
				const rect = hero.getBoundingClientRect()
				if (rect.bottom > 24 && rect.top < window.innerHeight - 24) setDecorReady(true)
			}, entry === "return" ? 180 : 0)
		}
		if (typeof IntersectionObserver === "undefined") { schedule(); return () => clearTimeout(timer) }
		const observer = new IntersectionObserver(([observation]) => {
			if (observation.isIntersecting) schedule()
			else clearTimeout(timer)
		})
		observer.observe(hero)
		return () => { observer.disconnect(); clearTimeout(timer) }
	}, [entry, reducedMotion, decorReady])

	const scrollToAnchor = (event: MouseEvent<HTMLAnchorElement>) => {
		if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || reducedMotion) return
		const destination = document.getElementById(event.currentTarget.hash.substring(1))
		if (destination) {
			event.preventDefault()
			destination.scrollIntoView({ behavior: "smooth" })
		}
	}

	const navClass = "cursor-pointer block text-sm p-2 text-zinc-400 hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 rounded-sm"
	return (
		<BackgroundLines showLines={decorReady && !reducedMotion} className="motion-reduce:[&>svg]:hidden">
			<section ref={heroRef} id="home" data-home-entrance={entry === "first" ? "first" : undefined} className={`relative flex flex-col items-center justify-center w-full h-[100svh] snap-start ${styles.scrollHero}`}>
				<nav aria-label={fa ? "منوی اصلی" : "Main navigation"} className={`pb-6 md:pb-0 md:my-16 ${styles.fade}`}>
					<ul className="flex flex-wrap items-center justify-center gap-1 md:gap-6">
						{navigation.map(item => (
							<li key={item.href}>
								<Magnetic>
									{item.href.startsWith("#")
										? <a href={item.href} onClick={scrollToAnchor} className={navClass}>{item[locale]}</a>
										: <Link href={localPath(item.href, locale)} className={navClass}>{item[locale]}</Link>}
								</Magnetic>
							</li>
						))}
					</ul>
				</nav>
				<div className={`hidden w-full md:block bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 ${entry === "first" ? "motion-safe:animate-glow motion-safe:animate-fade-left" : ""}`} />
				{decorReady && !reducedMotion && <Particles
					className={`absolute inset-0 -z-10 h-full w-full ${styles.particleCanvas}`}
					quantity={54}
				/>}
				<h1
					dir="ltr"
					aria-label={fa ? "محمدجواد سپاهی | Emjay" : "Emjay Sepahi"}
					className={`z-10 font-tel text-6xl text-transparent bg-white font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text ${styles.title}`}
				>
					<span className="linear-wipe-fir lowercase">E</span>
					<span>M</span>
					<span>J</span>
					<span>A</span>
					<span>Y</span>
				</h1>
				<div className={`flex gap-3 md:mt-12 mb-0 text-center ${styles.subtle}`}>
					<p className={`text-sm md:text-xl font-bold ${styles.parallax}`}>
						<span className="linear-wipe-sec">{fa ? "طراحی" : "Design."}</span>
					</p>
					<p className={`text-sm md:text-xl font-bold ${styles.parallaxClose}`}>
						<span className="linear-wipe-thr">{fa ? "توسعه" : "Develop."}</span>
					</p>
					<p className={`text-sm md:text-xl font-bold ${styles.parallaxFar}`}>
						<span className="linear-wipe-for">{fa ? "پیاده سازی" : "Create."}</span>
					</p>
				</div>
				<div className={`mb-8 mt-4 text-center ${styles.subtle}`}>
					<h2 className="text-sm text-zinc-400">{fa ? "ساده قشنگ تره" : "Keep it simple."}</h2>
				</div>
				<div data-hero-decor className={`absolute bottom-8 ${decorReady ? "motion-safe:animate-bounce" : ""}`}>
					<a
						href="#skills"
						onClick={scrollToAnchor}
						aria-label={fa ? "رفتن به مهارت‌ها" : "Scroll to skills"}
						className="cursor-pointer text-zinc-400 hover:text-zinc-100 p-2 block"
					>
						<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<path d="M12 5v14" />
							<path d="m19 12-7 7-7-7" />
						</svg>
					</a>
				</div>
			</section>
		</BackgroundLines>
	)
}
