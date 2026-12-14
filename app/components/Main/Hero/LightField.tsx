import { memo, useEffect, useRef } from "react"
import styles from "./entrance.module.css"

// Each bundle is a fan of cubic curves. The strands cross at different
// depths, concentrating the light where the ribbon turns edge-on.
function strands(layer: number, mix: number) {
  const paths = []
  const round = Math.round
  for (let i = 0; i < 80; i++) {
    const t = i / 79
    const bend = Math.sin(Math.PI * t)
    switch (mix) {
      case 1: {
        // A tilted torus traced by a rotating stack of closed ellipses.
        const tilt = round(-67 + 118 * t + 45 * layer)
        const angle = (tilt * Math.PI) / 180
        const radius = 235 + 65 * layer
        const cx = 128 + 56 * bend
        const cy = 380 + 140 * t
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
        const rise = round((layer ? -1 : 1) * (110 + t * 280))
        paths.push(
          `M-120 ${y} C-20 ${y - rise} 100 ${y + rise} 210 ${y} S415 ${y + rise} 520 ${y} S720 ${y + rise} 940 ${y}`,
        )
        break
      }
      case 3: {
        // Nested arches open towards the edge of the screen.
        const x = round(130 + 440 * t + layer * 95)
        const y = round(410 + 140 * bend - 72 * layer)
        paths.push(`M-80 ${round(80 + t * 210)} C${x} -100 ${x} ${y} 90 ${y} S${x} 990 -80 ${round(850 - t * 80)}`)
        break
      }
      default: {
        const start = round(285 + t * 375 + layer * 145)
        const fold = round(490 - 235 * t + 62 * bend + layer * 135)
        const tail = round(545 + 160 * t + layer * 100)
        paths.push(
          `M-100 ${start} C84 ${start + 90} ${round(115 + 85 * t)} ${fold - 110} 290 ${fold} S590 ${tail + 120} 950 ${tail - 140}`,
        )
      }
    }
  }
  return paths.join(" ")
}

// Blend several periodic signals with random phases. The endpoints and
// velocities match across the loop. The browser interpolates the transforms
// without JS or path regeneration on animation frames.
function flow() {
  const phases = Array.from({ length: 5 }, () => Math.random() * Math.PI * 2)
  return Array.from({ length: 181 }, (_, i) => {
    const t = (2 * Math.PI * i) / 180
    const wave = (index: number, frequency: number) => Math.sin(frequency * t + phases[index])
    const shift = 6 * wave(0, 5) + 2.5 * wave(1, 9)
    const twist = 9 * wave(2, 4) + 4 * wave(3, 7)
    const reach = 1 + 0.105 * wave(4, 3) + 0.04 * wave(0, 8)
    const height = 1 + 0.12 * wave(1, 4)
    return { transform: `translateY(${shift}%) skewY(${twist}deg) scale(${reach}, ${height})` }
  })
}

function Ribbon({ side, mix }: { side: string; mix: number }) {
  // Keep the two paths on one compositor layer per side. Tight bounds
  // avoid blending the transparent tails across most of the viewport.
  const id = "silk-" + side
  const width = [600, 500, 640, 500][mix]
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
        {[0, 1].map(layer => (
          <path
            key={layer}
            d={strands(layer, mix)}
            stroke={`url(#${id})`}
            fill="none"
            strokeOpacity={layer ? 0.28 : mix === 1 ? 0.46 : 0.68}
            strokeWidth={layer ? 0.65 : 0.85}
          />
        ))}
      </svg>
    </div>
  )
}

export const LightField = memo(function LightField({ mix }: { mix: number }) {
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
        animations = Array.from(ribbons, (ribbon) =>
          ribbon.animate(flow(), { duration: 54000 + Math.random() * 20000, iterations: Infinity }),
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
  }, [mix])

  return (
    <div ref={field} className={styles.field} aria-hidden="true" key={mix}>
      <div className={styles.west}>
        <Ribbon side="west" mix={mix} />
      </div>
      <div className={styles.east}>
        <Ribbon side="east" mix={mix} />
      </div>
    </div>
  )
})
