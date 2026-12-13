"use client"

import { useEffect, useState, type CSSProperties } from "react"
import type { Locale } from "@/lib/locale"
import styles from "./style.module.css"

const SEEN_KEY = "emjayi-home-intro-v1"
const MIN_REVEAL_MS = 340
const MAX_REVEAL_MS = 560
const EXIT_MS = 280

export default function Preloader({ locale }: { locale: Locale }) {
	const [phase, setPhase] = useState<"idle" | "loading" | "exit">("idle")
	const words = locale === "fa"
		? ["من…", "طراح", "فول‌استک", "توسعه‌دهنده‌ام"]
		: ["I am", "A Designer", "A Full Stack", "Developer"]

	useEffect(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
		if (preference.matches || window.location.hash) return

		try {
			if (sessionStorage.getItem(SEEN_KEY)) return
		} catch {
			// A browser can disable session storage; the intro still self-dismisses.
		}

		const started = performance.now()
		let active = true
		let dismissed = false
		let revealTimer = 0
		let exitTimer = 0
		setPhase("loading")

		const markSeen = () => {
			try { sessionStorage.setItem(SEEN_KEY, "1") } catch { /* Optional visit memory. */ }
		}

		const dismiss = () => {
			if (!active || dismissed) return
			dismissed = true
			markSeen()
			setPhase("exit")
			exitTimer = window.setTimeout(() => setPhase("idle"), EXIT_MS + 20)
		}

		const onPreference = () => {
			if (!preference.matches || !active) return
			dismissed = true
			markSeen()
			setPhase("idle")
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
	}, [])

	if (phase === "idle") return null

	return (
		<div aria-hidden="true" className={styles.lifetime} data-home-preloader>
			<div className={`${styles.introduction} ${phase === "exit" ? styles.exit : ""}`}>
				<p>
					{words.map((word, i) => (
						<span className={styles.word} key={word} style={{ "--word-index": i } as CSSProperties}>{word}</span>
					))}
				</p>
			</div>
		</div>
	)
}
