"use client"

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react"
import styles from "./spotlight-card.module.css"

export default function SpotlightCard({
  children, className = "", spotlightColor = "rgba(255, 255, 255, 0.25)",
}: { children: ReactNode; className?: string; spotlightColor?: string }) {
  const card = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || document.documentElement.hasAttribute("data-page-scrolling")) return
    pointer.current = { x: event.clientX, y: event.clientY }
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      if (!card.current || document.documentElement.hasAttribute("data-page-scrolling")) return
      const rect = card.current.getBoundingClientRect()
      card.current.style.setProperty("--spotlight-x", `${pointer.current.x - rect.left}px`)
      card.current.style.setProperty("--spotlight-y", `${pointer.current.y - rect.top}px`)
    })
  }

  return <div ref={card} onPointerMove={follow}
    className={`relative rounded-3xl border dark:border-neutral-800 dark:bg-neutral-900 bg-zinc-500 border-zinc-400 overflow-hidden p-8 ${styles.card} ${className}`}
    style={{ "--spotlight-color": spotlightColor } as CSSProperties}>
    <div className={styles.light} aria-hidden="true" />
    {children}
  </div>
}
