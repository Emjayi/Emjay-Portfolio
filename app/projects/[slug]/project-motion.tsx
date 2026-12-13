import type { ReactNode } from "react"
import styles from "./project.module.css"

// Keep only one small compositor-only scroll effect on a case study.
export function CaseStudyHeroMotion({ children }: { children: ReactNode }) {
  return <div className={styles.heroFrame}><div className={styles.heroParallax}>{children}</div></div>
}
