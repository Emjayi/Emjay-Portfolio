"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef, type ReactNode } from "react"
import styles from "./project.module.css"

export function CaseStudyHeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 0.52, 1], [1.035, 1, 1.035])
  const y = useTransform(scrollYProgress, [0, 0.52, 1], ["-0.8%", "0%", "0.8%"])
  return <div ref={ref} className={styles.heroFrame}><motion.div style={reduced ? undefined : { scale, y }}>{children}</motion.div></div>
}

export function CaseStudyReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.74"] })
  const y = useTransform(scrollYProgress, [0, 1], [20, 0])
  return <motion.div ref={ref} style={reduced ? undefined : { y }}>{children}</motion.div>
}
