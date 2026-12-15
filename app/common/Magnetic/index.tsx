"use client"

import { cloneElement, useEffect, useRef, type ReactElement } from "react"

export default function Magnetic({ children, spring = false }: { children: ReactElement; spring?: boolean }) {
  const target = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = target.current
    if (!element || !CSS.supports("translate", "1px") ||
        !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
    if (spring) return attachSpring(element)
    let bounds: DOMRect | undefined
    let offsetX = 0
    let offsetY = 0
    let frame = 0
    let release: Animation | undefined
    const original = element.style.translate

    function onEnter() {
      if (!element) return
      release?.cancel()
      bounds = element.getBoundingClientRect()
    }

    function onMove(event: PointerEvent) {
      if (!element || !bounds || document.documentElement.hasAttribute("data-page-scrolling")) return
      offsetX = (event.clientX - bounds.left - bounds.width / 2) * .35
      offsetY = (event.clientY - bounds.top - bounds.height / 2) * .35
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0
        if (!document.documentElement.hasAttribute("data-page-scrolling")) element.style.translate = `${offsetX}px ${offsetY}px`
      })
    }

    function onLeave() {
      if (!element) return
      cancelAnimationFrame(frame)
      frame = 0
      bounds = undefined
      const from = element.style.translate
      element.style.translate = original
      if (from && from !== original) {
        release?.cancel()
        release = element.animate([
          { translate: from },
          { translate: `${offsetX * -.10}px ${offsetY * -.10}px`, offset: .68 },
          { translate: original || "0px 0px" },
        ], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" })
      }
      offsetX = 0
      offsetY = 0
    }

    element.addEventListener("pointerenter", onEnter)
    element.addEventListener("pointermove", onMove, { passive: true })
    element.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      release?.cancel()
      element.style.translate = original
      element.removeEventListener("pointerenter", onEnter)
      element.removeEventListener("pointermove", onMove)
      element.removeEventListener("pointerleave", onLeave)
    }
  }, [spring])

  return cloneElement(children, { ref: target } as never)
}

function attachSpring(element: HTMLElement) {
  const original = element.style.translate
  let frame = 0, last = 0, x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0
  let bounds: { x: number; y: number; width: number; height: number } | undefined
  const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)")
  const limit = (value: number, max: number) => Math.min(max, Math.max(-max, value))

  function animate(now: number) {
    const dt = Math.min((now - last) / 1000, .033)
    last = now
    // Small substeps keep the same spring response on 60Hz/120Hz displays.
    const steps = Math.max(1, Math.ceil(dt / .008))
    const step = dt / steps
    for (let i = 0; i < steps; i++) {
      vx += ((tx - x) * 245 - vx * 16) * step
      vy += ((ty - y) * 245 - vy * 16) * step
      x += vx * step
      y += vy * step
    }
    const still = Math.abs(tx - x) + Math.abs(ty - y) < .13 && Math.abs(vx) + Math.abs(vy) < .34
    if (still) {
      x = tx; y = ty; vx = 0; vy = 0; frame = 0
      element.style.translate = x || y ? `${x}px ${y}px` : original
      return
    }
    element.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`
    frame = requestAnimationFrame(animate)
  }
  function wake() {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(animate)
  }
  function enter(event: PointerEvent) {
    if (!media.matches || event.pointerType !== "mouse") return
    const rect = element.getBoundingClientRect()
    bounds = { x: rect.left - x, y: rect.top - y, width: rect.width, height: rect.height }
  }
  function move(event: PointerEvent) {
    if (!bounds || !media.matches || event.pointerType !== "mouse" ||
        document.documentElement.hasAttribute("data-page-scrolling")) return
    tx = limit((event.clientX - bounds.x - bounds.width / 2) * .44, 15)
    ty = limit((event.clientY - bounds.y - bounds.height / 2) * .44, 10)
    wake()
  }
  function release() {
    bounds = undefined
    tx = 0; ty = 0
    if (x || y || vx || vy) wake()
  }
  function reset() {
    cancelAnimationFrame(frame)
    frame = 0; x = 0; y = 0; vx = 0; vy = 0; tx = 0; ty = 0
    bounds = undefined
    element.style.translate = original
  }
  element.addEventListener("pointerenter", enter)
  element.addEventListener("pointermove", move, { passive: true })
  element.addEventListener("pointerleave", release)
  element.addEventListener("pointercancel", release)
  media.addEventListener("change", reset)
  document.addEventListener("portfolio:scrollstate", release)
  return () => {
    reset()
    element.removeEventListener("pointerenter", enter)
    element.removeEventListener("pointermove", move)
    element.removeEventListener("pointerleave", release)
    element.removeEventListener("pointercancel", release)
    media.removeEventListener("change", reset)
    document.removeEventListener("portfolio:scrollstate", release)
  }
}
