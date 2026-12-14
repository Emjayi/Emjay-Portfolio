import { memo } from "react"
import { heroSample } from "@/lib/hero-mix"
import styles from "./entrance.module.css"

const bands = 18
const round = Math.round

function form(mix: number, seed: number, east: boolean) {
  const offset = east ? 30 : 10
  const sample = (i: number) => heroSample(seed, i + offset)
  const swing = (sample(0) - 0.5) * 4
  const pitch = 11 + sample(1) * 9
  const reach = round(335 + sample(2) * 136)
  const sign = east ? 1 : -1

  if (mix === 2) {
    // A tilted orbital lens, not a mirrored ribbon.
    return Array.from({ length: 13 }, (_, i) => <ellipse key={i} cx="180" cy="450"
      rx={145 + i * 14} ry={35 + i * 8} transform={`rotate(${sign * (33 + i * 3)} 180 450)`}
      opacity={0.28 + (i % 5) * 0.14} />)
  }
  if (mix === 3) {
    // Vertical strings of woodland light. Circles stay small and never approach the UI.
    return Array.from({ length: 62 }, (_, i) => {
      const x = round(9 + sample(i + 70) * (reach + 40))
      const y = round(88 + sample(i + 137) * 725)
      const size = 1 + sample(i + 211) * 4
      return <circle key={i} cx={x} cy={y} r={size.toFixed(1)} fill="currentColor" opacity={0.18 + sample(i + 280) * 0.65} />
    })
  }
  if (mix === 4) {
    // Dotted drafting grid with offset registration crosses.
    return Array.from({ length: 8 }, (_, i) => {
      const x = 28 + i * 56
      const y = 106 + round(sample(i + 6) * 72)
      return <g key={i}>
        <path d={`M${x} ${y}v${700 - i * 23} M10 ${y + i * 60}H${reach - i * 10}`} strokeDasharray="2 11" opacity=".55"/>
        <path d={`M${x-8} ${y+37}h16 m-8 -8v16`} opacity=".75"/>
      </g>
    })
  }
  return Array.from({ length: bands }, (_, i) => {
    const y = round(285 + i * pitch)
    let d: string
    if (mix === 1) {
      // Glowing sawtooth ridgelines.
      d = `M-40 ${y+185} L${65+i*9} ${y-116} L${130+i*10} ${y+26} L${208+i*9} ${y-139} L${reach} ${y+150}`
    } else if (mix === 5) {
      // Tall architectural arches; the negative space stays around the central wordmark.
      const x = round(15 + i * pitch)
      const rise = round(156 + i * pitch * 1.35)
      d = `M${x} 815V${420 - rise / 3} Q${x} ${110 + rise / 5} ${268 + i*8} ${170 + i*5} Q${reach-i*6} ${205+i*7} ${reach-i*5} 803`
    } else if (mix === 6) {
      // Sunburst: widely spaced, growing spokes instead of a continuous fabric.
      const angle = (i / (bands - 1) - 0.5) * 2.18 + swing * 0.12
      const start = 85 + sample(i + 45) * 72
      const end = 390 + sample(i + 74) * 130
      d = `M${round(Math.cos(angle)*start-34)} ${round(450+Math.sin(angle)*start)}L${round(Math.cos(angle)*end-34)} ${round(450+Math.sin(angle)*end)}`
    } else {
      const bend = round(80 + i * 16 + swing * 30)
      d = `M-45 ${y-130} C56 ${y+72} 154 ${y+bend} 233 ${y+8} S${reach-37} ${y-125} ${reach} ${y+12}`
    }
    return <path key={i} d={d} strokeWidth={mix === 6 && i % 4 === 0 ? 2.2 : 1.15}
      opacity={0.35 + (i % 7) * 0.08}/>
  })
}

export const LightField = memo(function LightField({ mix, seed }: { mix: number; seed: number | null }) {
  return (
    <div className={styles.field} data-hero-art={mix} aria-hidden="true">
      <svg className={styles.art} viewBox="0 0 1440 900" preserveAspectRatio="none" width="100%" height="100%">
        <defs>
          <linearGradient id="emjayi-hero-edge">
            <stop stopColor="white"/>
            <stop offset=".7" stopColor="white" stopOpacity=".88"/>
            <stop offset="1" stopColor="white" stopOpacity="0"/>
          </linearGradient>
          <mask id="emjayi-hero-fade" maskUnits="userSpaceOnUse" x="-60" y="0" width="630" height="900">
            <rect x="-60" width="630" height="900" fill="url(#emjayi-hero-edge)"/>
          </mask>
        </defs>
        <g className={styles.artWest} transform="translate(0,0)">
          <g fill="none" stroke="currentColor" mask="url(#emjayi-hero-fade)">{form(mix, seed ?? 0, false)}</g>
        </g>
        <g className={styles.artEast} transform="translate(1440,900) rotate(180)">
          <g fill="none" stroke="currentColor" mask="url(#emjayi-hero-fade)">{form(mix, seed ?? 0, true)}</g>
        </g>
      </svg>
    </div>
  )
})
