"use client"

import { cloneElement, useEffect, useRef, type ReactElement } from "react"

export default function Magnetic({ children }: { children: ReactElement }) {
	const target = useRef<HTMLElement | null>(null)

	useEffect(() => {
		const element = target.current
		if (!element || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
		let active = true
		let over = false
		let clear: (() => void) | undefined
		let pending: Promise<void> | undefined
		let bounds: DOMRect | undefined
		let offset = { x: 0, y: 0 }
		let animate: ((x: number, y: number) => void) | undefined
		function onEnter() {
			if (!element) return
			over = true
			bounds = element.getBoundingClientRect()
			if (!pending) pending = import("gsap").then(({ gsap }) => {
				if (!active) return
				const x = gsap.quickTo(element, "x", { duration: .6, ease: "elastic.out(1, .34)" })
				const y = gsap.quickTo(element, "y", { duration: .6, ease: "elastic.out(1, .34)" })
				clear = () => { gsap.killTweensOf(element, "x,y"); gsap.set(element, { clearProps: "transform" }) }
				animate = (a, b) => { x(a); y(b) }
				if (over) animate(offset.x, offset.y)
			}).catch(() => undefined)
		}
		function onMove(event: PointerEvent) {
			if (!bounds) return
			offset = {
				x: (event.clientX - bounds.left - bounds.width / 2) * .35,
				y: (event.clientY - bounds.top - bounds.height / 2) * .35,
			}
			animate?.(offset.x, offset.y)
		}
		function onLeave() {
			over = false
			bounds = undefined
			offset = { x: 0, y: 0 }
			animate?.(0, 0)
		}
		element.addEventListener("pointerenter", onEnter)
		element.addEventListener("pointermove", onMove, { passive: true })
		element.addEventListener("pointerleave", onLeave)
		return () => {
			active = false
			element.removeEventListener("pointerenter", onEnter)
			element.removeEventListener("pointermove", onMove)
			element.removeEventListener("pointerleave", onLeave)
			clear?.()
		}
	}, [])

	return cloneElement(children, { ref: target } as never)
}
