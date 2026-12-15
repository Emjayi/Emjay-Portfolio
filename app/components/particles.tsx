"use client"

import { useEffect, useRef } from "react"

interface ParticlesProps {
	className?: string
	quantity?: number
	staticity?: number
	ease?: number
	refresh?: boolean
}

type Particle = {
	x: number; y: number; dx: number; dy: number; ox: number; oy: number
	alpha: number; target: number; radius: number; magnetism: number
}

export default function Particles({
	className = "",
	quantity = 90,
	staticity = 40,
	ease = 50,
	refresh = true,
}: ParticlesProps) {
	const viewport = useRef<HTMLDivElement>(null)
	const canvas = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const layer = viewport.current
		const surface = canvas.current
		const ctx = surface?.getContext("2d")
		if (!layer || !surface || !ctx) return

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
		let visible = typeof IntersectionObserver === "undefined"
		let frame = 0
		let lastRender = 0
		let width = 0
		let height = 0
		let inputX = 0
		let inputY = 0
		let compact = false
		let needsResize = true
		let circles: Particle[] = []
		const active = () => visible && !document.hidden && !reduced.matches && !document.documentElement.hasAttribute("data-page-scrolling")
		const newParticle = (): Particle => ({
			x: Math.random() * width,
			y: Math.random() * height,
			dx: (Math.random() - 0.5) * 0.2,
			dy: (Math.random() - 0.5) * 0.2,
			ox: 0, oy: 0, alpha: 0,
			target: Math.random() * 0.6 + 0.1,
			radius: Math.floor(Math.random() * 2) + 0.3,
			magnetism: Math.random() * 4 + 0.1,
		})

		const resize = () => {
			const rect = layer.getBoundingClientRect()
			width = Math.max(1, rect.width)
			height = Math.max(1, rect.height)
			compact = matchMedia("(pointer: coarse)").matches || width < 600
			const pixelRatio = Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5, Math.sqrt(1_600_000 / (width * height)))
			surface.width = Math.max(1, Math.round(width * pixelRatio))
			surface.height = Math.max(1, Math.round(height * pixelRatio))
			ctx.setTransform(surface.width / width, 0, 0, surface.height / height, 0, 0)
			ctx.fillStyle = "#fff"
			circles = Array.from({ length: compact ? Math.round(quantity * 0.85) : quantity }, newParticle)
			needsResize = false
		}

		const render = (now: number) => {
			frame = 0
			if (!active()) return
			if (needsResize) resize()
			// About 30fps on touch devices; use timestamps to keep speed unchanged.
			const elapsed = lastRender ? now - lastRender : 1000 / 60
			if (elapsed >= (compact ? 1000 / 31 : 1000 / 46) || !lastRender) {
				lastRender = now
				const speed = Math.min(3, elapsed / (1000 / 60))
				ctx.clearRect(0, 0, width, height)
				for (let i = 0; i < circles.length; i++) {
					const p = circles[i]
					p.ox += ((inputX * p.magnetism) / staticity - p.ox) * Math.min(1, speed / ease)
					p.oy += ((inputY * p.magnetism) / staticity - p.oy) * Math.min(1, speed / ease)
					p.x += p.dx * speed
					p.y += p.dy * speed
					const x = p.x + p.ox
					const y = p.y + p.oy
					const distance = Math.min(x - p.radius, width - x - p.radius, y - p.radius, height - y - p.radius)
					if (p.x < -p.radius || p.x > width + p.radius || p.y < -p.radius || p.y > height + p.radius) {
						circles[i] = newParticle()
						continue
					}
					p.alpha = Math.min(p.target, p.alpha + 0.02 * speed)
					ctx.globalAlpha = p.alpha * Math.min(1, Math.max(0, distance / 20))
					ctx.beginPath()
					ctx.arc(x, y, p.radius, 0, Math.PI * 2)
					ctx.fill()
				}
				ctx.globalAlpha = 1
			}
			frame = requestAnimationFrame(render)
		}

		const paintStill = () => {
			if (needsResize) resize()
			ctx.clearRect(0, 0, width, height)
			for (const p of circles) {
				ctx.globalAlpha = p.target
				ctx.beginPath()
				ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
				ctx.fill()
			}
			ctx.globalAlpha = 1
		}

		const sync = () => {
			if (!active()) {
				cancelAnimationFrame(frame)
				frame = 0
				lastRender = 0
				if (visible && !document.hidden && reduced.matches) paintStill()
			} else if (!frame) {
				frame = requestAnimationFrame(render)
			}
		}

		const onPointerMove = (event: PointerEvent) => {
			if (!active() || compact) return
			inputX = event.clientX - width / 2
			inputY = event.clientY - height / 2
		}
		const onResize = () => { needsResize = true; sync() }
		const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting
			sync()
		}) : undefined
		observer?.observe(layer)
		const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : undefined
		resizeObserver?.observe(layer)

		sync()
		window.addEventListener("pointermove", onPointerMove, { passive: true })
		window.addEventListener("resize", onResize, { passive: true })
		document.addEventListener("visibilitychange", sync)
		document.addEventListener("portfolio:scrollstate", sync)
		reduced.addEventListener("change", sync)
		return () => {
			cancelAnimationFrame(frame)
			observer?.disconnect()
			resizeObserver?.disconnect()
			window.removeEventListener("pointermove", onPointerMove)
			window.removeEventListener("resize", onResize)
			document.removeEventListener("visibilitychange", sync)
			document.removeEventListener("portfolio:scrollstate", sync)
			reduced.removeEventListener("change", sync)
		}
	}, [ease, quantity, refresh, staticity])

	return (
		<div className={className} ref={viewport} aria-hidden="true">
			<canvas ref={canvas} className="block h-full w-full" />
		</div>
	)
}
