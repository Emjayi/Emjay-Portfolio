"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useEffect, useState, type MouseEvent } from "react"
import Particles from "../../particles"
import Magnetic from "@/app/common/Magnetic"
import { LanguageSwitcher } from "@/app/components/language-switcher"
import { localPath, type Locale } from "@/lib/locale"
import Link from "next/link"
import { BackgroundLines } from "../../ui/background-lines"

const navigation = [
	{ en: "Projects", fa: "پروژه‌ها", href: "#projects" },
	{ en: "Tools", fa: "ابزارها", href: "/tools" },
	{ en: "Blog", fa: "وبلاگ", href: "/blog" },
	{ en: "Contact", fa: "تماس", href: "#contacts" },
]

export default function Hero({ locale }: { locale: Locale }) {
	const fa = locale === "fa"
	const reducedMotion = useReducedMotion()
	const [particlesReady, setParticlesReady] = useState(false)
	useEffect(() => { setParticlesReady(true) }, [])
	const { scrollYProgress } = useScroll()
	const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
	const y4 = useTransform(scrollYProgress, [0, 1], [0, -200])
	const y6 = useTransform(scrollYProgress, [0, 1], [0, -700])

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
		<BackgroundLines className="motion-reduce:[&>svg]:hidden">
			<section id="home" className="relative flex flex-col items-center justify-center w-full h-[100svh] snap-start">
				<nav aria-label={fa ? "منوی اصلی" : "Main navigation"} className="pb-6 md:pb-0 md:my-16 motion-safe:animate-fade-in">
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
						<li><LanguageSwitcher /></li>
					</ul>
				</nav>
				<div className="hidden w-full motion-safe:animate-glow md:block motion-safe:animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
				{particlesReady && !reducedMotion && <Particles
					className="absolute inset-0 -z-10 motion-safe:animate-fade-in !w-[98%] overflow-visible h-[300vh]"
					quantity={150}
				/>}
				<motion.h1
					dir="ltr"
					aria-label={fa ? "محمدجواد سپاهی | Emjay" : "Emjay Sepahi"}
					style={reducedMotion ? {} : { y: y2 }}
					className="z-10 font-tel text-6xl text-transparent duration-400 bg-white motion-safe:animate-title font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text"
				>
					<motion.span className="linear-wipe-fir lowercase">E</motion.span>
					<motion.span>M</motion.span>
					<motion.span>J</motion.span>
					<motion.span>A</motion.span>
					<motion.span>Y</motion.span>
				</motion.h1>
				<div className="flex gap-3 md:mt-12 mb-0 text-center duration-700 motion-safe:animate-fade-in">
					<motion.p style={reducedMotion ? {} : { y: y2 }} className="linear-wipe-sec text-sm md:text-xl font-bold">
						{fa ? "طراحی." : "Design."}
					</motion.p>
					<motion.p style={reducedMotion ? {} : { y: y4 }} className="linear-wipe-thr text-sm md:text-xl font-bold">
						{fa ? "توسعه." : "Develop."}
					</motion.p>
					<motion.p style={reducedMotion ? {} : { y: y6 }} className="linear-wipe-for text-sm md:text-xl font-bold">
						{fa ? "خلق." : "Create."}
					</motion.p>
				</div>
				<div className="mb-8 mt-4 text-center motion-safe:animate-fade-in">
					<h2 className="text-sm text-zinc-400">{fa ? "ساده نگهش دار." : "Keep it simple."}</h2>
				</div>
				<div className="absolute bottom-8 motion-safe:animate-bounce">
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
