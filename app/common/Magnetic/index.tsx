"use client"

import { cloneElement, useEffect, useRef, type ReactElement } from "react"

export default function Magnetic({ children }: { children: ReactElement }) {
  const target = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = target.current
    if (!element || !CSS.supports("translate", "1px") ||
        !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return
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
  }, [])

  return cloneElement(children, { ref: target } as never)
}
