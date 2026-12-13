import type { ReactNode } from "react"
import styles from "./project.module.css"

// CSS view timelines keep these page effects off the JavaScript scroll path.
export function CaseStudyHeroMotion({ children }: { children: ReactNode }) {
  return <div className={styles.heroFrame}><div className={styles.heroParallax}>{children}</div></div>
}

export function CaseStudyReveal({ children }: { children: ReactNode }) {
  return <div className={styles.scrollReveal}>{children}</div>
}
