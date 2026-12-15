import { memo, useEffect, useRef } from "react"
import { heroSample } from "@/lib/hero-mix"
import styles from "./entrance.module.css"

// Each bundle is a fan of cubic curves. The strands cross at different
// depths, concentrating the light where the ribbon turns edge-on.
function strands(layer: number, mix: number, shape: (channel: number) => number) {
  const paths = []
  const round = Math.round
  const fullness = 0.76 + shape(4) * 0.48
  const sweep = (shape(5) - 0.5) * 110
  const lift = (shape(6) - 0.5) * 100
  for (let i = 0; i < 80; i++) {
    const p = i / 79
    const t = p + (shape(7) - 0.5) * 0.7 * p * (1 - p)
    const bend = Math.sin(Math.PI * t) * fullness
    switch (mix) {
      case 1: {
        // A tilted torus traced by a rotating stack of closed ellipses.
        const tilt = round(-67 + 118 * t + 45 * layer + sweep * 0.22)
        const angle = (tilt * Math.PI) / 180
        const radius = 235 + 65 * layer + sweep * 0.45
        const cx = 128 + 56 * bend
        const cy = 380 + 140 * t + lift * bend
        const dx = radius * Math.cos(angle)
        const dy = radius * Math.sin(angle)
        const start = round(cx - dx) + " " + round(cy - dy)
        const end = round(cx + dx) + " " + round(cy + dy)
        const arc = "A" + radius + " " + round(64 + 49 * bend) + " " + tilt + " 0 1 "
        paths.push("M" + start + arc + end + arc + start)
        break
      }
      case 2: {
        // Braided, alternating peaks with a wide gap between the two bands.
        const y = round(384 + 130 * layer + 52 * (t - 0.5))
        const rise = round((layer ? -1 : 1) * (110 + t * 280 * fullness) + sweep * bend)
        paths.push(
          `M-120 ${y} C-20 ${y - rise} 100 ${y + rise} 210 ${y} S415 ${y + rise} 520 ${y} S720 ${y + rise} 940 ${y}`,
        )
        break
      }
      case 3: {
        // Nested arches open towards the edge of the screen.
        const x = round(130 + 440 * t + layer * 95 + sweep * bend)
        const y = round(410 + 140 * bend - 72 * layer + lift * t)
        paths.push(`M-80 ${round(80 + t * 210)} C${x} -100 ${x} ${y} 90 ${y} S${x} 990 -80 ${round(850 - t * 80)}`)
        break
      }
      case 4: {
        // Light converges at two opposing lens points before opening to the edge.
        const y = round(450 + (t - 0.5) * (layer ? 345 : 480))
        const gap = round(72 + t * 205 * fullness)
        const hinge = round(232 + layer * 70 + sweep)
        paths.push(`M-100 ${y} C70 ${y - gap} ${hinge - 30} ${450 + gap} ${hinge} 450 S${hinge + 150} ${450 - gap} 620 ${y - 45}`)
        break
      }
      case 5: {
        // Comet tails wrap around a quiet center, then flare out as a fan.
        const y = round(580 - bend * 100 + (t - 0.5) * 218 + layer * 85)
        const reach = round(180 + 310 * t + layer * 92 + sweep * bend)
        const rise = round(72 + 236 * t * fullness + lift * bend)
        paths.push(`M-90 ${y + rise} C60 ${y + 85} 160 ${y + 15} ${reach - 105} ${y} S${reach + 48} ${y - rise * 1.8} ${reach + 35} ${y - rise}`)
        break
      }
      case 6: {
        // Two stacked folds share a broad silhouette but never overlap the wordmark.
        const y = round(270 + t * 272 + 168 * layer)
        const crest = round(y - 105 - t * 74 * fullness + lift * bend)
        paths.push(`M-110 ${y + 100} C55 ${y - 105} 142 ${crest} 228 ${crest} S388 ${y + 130} 524 ${y + 40} S665 ${y + 4} 900 ${y - 5}`)
        break
      }
      default: {
        const start = round(285 + t * 375 + layer * 145)
        const fold = round(490 - 235 * t + (62 + lift) * bend + layer * 135)
        const tail = round(545 + 160 * t + layer * 100)
        paths.push(
          `M-100 ${start} C84 ${start + 90} ${round(115 + 85 * t + sweep * bend)} ${fold - 110} ${round(290 + sweep)} ${fold} S590 ${tail + 120} 950 ${tail - 140}`,
        )
      }
    }
  }
  return paths.join(" ")
}

// Blend several periodic signals with random phases. The endpoints and
// velocities match across the loop. The browser interpolates the transforms
// without JS or path regeneration on animation frames.
function flow(seed: number, side: number) {
  const phases = Array.from({ length: 5 }, (_, i) => heroSample(seed, side * 5 + i + 25) * Math.PI * 2)
  return Array.from({ length: 181 }, (_, i) => {
    const t = (2 * Math.PI * i) / 180
    // Every wave begins at its resting transform. Matching endpoints and velocity
    // give uninterrupted movement without swapping the design after the first paint.
    const wave = (index: number, frequency: number) =>
      Math.sin(frequency * t + phases[index]) - Math.sin(phases[index])
    const shift = (side ? -1 : 1) * 4.2 * Math.sin(2 * t) + 2.4 * wave(0, 3)
    const twist = 3.8 * wave(2, 2) + 1.7 * wave(3, 5)
    const reach = 1 + 0.052 * wave(4, 2) + 0.023 * wave(0, 4)
    const height = 1 + 0.055 * wave(1, 3)
    return { transform: `translateY(${shift}%) skewY(${twist}deg) scale(${reach}, ${height})` }
  })
}

function Ribbon({ side, mix, seed }: { side: string; mix: number; seed: number | null }) {
  // Keep the two paths on one compositor layer per side. Tight bounds
  // avoid blending the transparent tails across most of the viewport.
  const id = "silk-" + side
  const sample = (i: number) => seed === null ? 0.5 : heroSample(seed, (side === "east" ? 16 : 8) + i)
  const width = [600, 500, 640, 500, 560, 595, 625][mix] + Math.round((sample(0) - 0.5) * 42)
  const y = Math.round((sample(1) - 0.5) * 86)
  const scale = 0.92 + sample(2) * 0.16
  const lean = Math.round((sample(3) - 0.5) * 16)
  return (
    <div className={styles.ribbon} style={{ width: (100 * width) / 950 + "%" }}>
      <svg viewBox={`0 72 ${width} 756`} preserveAspectRatio="none" width="100%" height="100%">
        <defs>
          <radialGradient id={id} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1"
            gradientTransform={`translate(0 450) scale(${width} 378)`}>
            <stop stopColor="var(--hot)" />
            <stop offset=".21" stopColor="var(--flash)" />
            <stop offset=".4" stopColor="var(--hot)" />
            <stop offset=".7" stopColor="var(--cold)" stopOpacity=".4" />
            <stop offset="1" stopColor="var(--cold)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(0 ${450 + y}) skewY(${lean}) scale(1 ${scale}) translate(0 -450)`}>
        {[0, 1].map(layer => (
          <path
            key={layer}
            d={strands(layer, mix, sample)}
            stroke={`url(#${id})`}
            fill="none"
            strokeOpacity={layer ? 0.28 : mix === 1 ? 0.46 : 0.68}
            strokeWidth={layer ? 0.65 : 0.85}
          />
        ))}
        </g>
      </svg>
    </div>
  )
}

export const LightField = memo(function LightField({ mix, seed }: { mix: number; seed: number | null }) {
  const field = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = field.current
    if (!node || !node.animate) return
    const ribbons = node.querySelectorAll(`.${styles.ribbon}`)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let animations: Animation[] = []

    function sync() {
      if (reduced.matches) {
        animations.forEach((animation) => animation.cancel())
        animations = []
        return
      }
      if (document.hidden) {
        animations.forEach((animation) => animation.pause())
        return
      }
      if (!animations.length) {
        animations = Array.from(ribbons, (ribbon, side) =>
          ribbon.animate(flow(seed ?? 0, side), { duration: 26000 + heroSample(seed ?? 0, 40 + side) * 6000, iterations: Infinity }),
        )
      } else {
        animations.forEach((animation) => animation.play())
      }
    }

    sync()
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      animations.forEach((animation) => animation.cancel())
    }
  }, [mix, seed])

  return (
    <div ref={field} data-portfolio-light="" className={styles.field} aria-hidden="true" key={mix}>
      <div className={styles.west}>
        <Ribbon side="west" mix={mix} seed={seed} />
      </div>
      <div className={styles.east}>
        <Ribbon side="east" mix={mix} seed={seed} />
      </div>
    </div>
  )
})
