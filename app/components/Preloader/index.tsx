"use client"

import { useEffect, useState, type CSSProperties } from "react"
import type { Locale } from "@/lib/locale"
import styles from "./style.module.css"

const MIN_REVEAL_MS = 2_000
const MAX_REVEAL_MS = 2_220
const EXIT_MS = 280
const WORD_BEATS = [
	{ delay: 0, duration: 840 },
	{ delay: 840, duration: 340 },
	{ delay: 1180, duration: 340 },
	{ delay: 1520, duration: 220 },
]

export default function Preloader({ locale, onReveal }: { locale: Locale; onReveal: (revealed: boolean) => void }) {
	const [phase, setPhase] = useState<"idle" | "loading" | "exit">("idle")
	const words = locale === "fa"
		? ["من…", "طراح", "فول‌استک", "توسعه‌دهنده‌ام"]
		: ["I am", "A Designer", "A Full Stack", "Developer"]

	useEffect(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
		if (preference.matches || window.location.hash) {
			onReveal(true)
			return
		}

		const started = performance.now()
		let active = true
		let dismissed = false
		let revealTimer = 0
		let exitTimer = 0
		setPhase("loading")

		const dismiss = () => {
			if (!active || dismissed) return
			dismissed = true
			setPhase("exit")
			onReveal(true)
			exitTimer = window.setTimeout(() => setPhase("idle"), EXIT_MS + 20)
		}

		const onPreference = () => {
			if (!preference.matches || !active) return
			dismissed = true
			setPhase("idle")
			onReveal(true)
		}

		const deadline = window.setTimeout(dismiss, MAX_REVEAL_MS)
		const fontsReady = () => {
			if (!active || dismissed) return
			revealTimer = window.setTimeout(dismiss, Math.max(0, MIN_REVEAL_MS - (performance.now() - started)))
		}
		if (document.fonts) void document.fonts.ready.then(fontsReady, fontsReady)
		else fontsReady()
		preference.addEventListener("change", onPreference)

		return () => {
			active = false
			window.clearTimeout(deadline)
			window.clearTimeout(revealTimer)
			window.clearTimeout(exitTimer)
			preference.removeEventListener("change", onPreference)
		}
	}, [onReveal])

	if (phase === "idle") return null

	return (
		<div aria-hidden="true" className={styles.lifetime} data-home-preloader data-phase={phase}
			style={{ "--intro-expire": `${MAX_REVEAL_MS + EXIT_MS + 160}ms`, "--intro-exit": `${EXIT_MS}ms` } as CSSProperties}>
			<div className={`${styles.introduction} ${phase === "exit" ? styles.exit : ""}`}>
				<p>
					{words.map((word, i) => (
						<span className={styles.word} key={word} style={{ "--word-delay": `${WORD_BEATS[i].delay}ms`, "--word-duration": `${WORD_BEATS[i].duration}ms` } as CSSProperties}>{word}</span>
					))}
				</p>
			</div>
		</div>
	)
}
