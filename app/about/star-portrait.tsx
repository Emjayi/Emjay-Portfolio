"use client"

import Image from "next/image"
import { useEffect, useRef, type PointerEvent } from "react"
import styles from "./about.module.css"

const extent = 1008
const cyberPortrait = "/images/about/emjay-cyber-stars.webp"
const tile = 72
const tiles = Math.ceil(extent / tile)
const pointerPreference = "(any-hover: hover) and (any-pointer: fine)"
const idleStops = [[.45,.23],[.62,.34],[.33,.48],[.68,.56],[.47,.64],[.63,.78],[.30,.80],[.51,.43]] as const
type IdleLeg = { fromX: number; fromY: number; toX: number; toY: number; elapsed: number; duration: number }
type Star = { x: number; y: number; color: string; opacity: number; ray: boolean }
type Grid = Star[][]
type Intent = { x: number; y: number; alpha: number }
type Patch = { left: number; top: number; right: number; bottom: number }
type Fragment = { sx: number; sy: number; x: number; y: number; side: number; opacity: number }
type Flying = { point: Star; x: number; y: number; strength: number }

function unpack(buffer: ArrayBuffer): Grid {
  if (buffer.byteLength % 8 || buffer.byteLength > 120_000) return []
  const data = new DataView(buffer)
  const grid: Grid = Array.from({ length: tiles * tiles }, () => [])
  for (let p = 0; p < data.byteLength; p += 8) {
    const x = data.getUint16(p, true) / 64
    const y = data.getUint16(p + 2, true) / 64
    if (x >= extent || y >= extent) continue
    const r = data.getUint8(p + 4), g = data.getUint8(p + 5), b = data.getUint8(p + 6)
    grid[Math.floor(y / tile) * tiles + Math.floor(x / tile)].push({
      x, y, color: `rgb(${r},${g},${b})`, opacity: data.getUint8(p + 7) / 255, ray: p % 184 === 0 && r > 115,
    })
  }
  return grid
}

export function AboutStarPortrait({ src, alt }: { src: string; alt: string }) {
  const surface = useRef<HTMLCanvasElement>(null)
  const source = useRef<HTMLImageElement>(null)
  const underlay = useRef<HTMLImageElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const control = useRef({ move: (_x: number, _y: number) => {}, leave: () => {} })
  useEffect(() => {
    const canvas = surface.current
    const photo = source.current
    const cyber = underlay.current
    const wrapper = art.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || !photo || !wrapper || !cyber) return
    const rest = document.createElement("canvas")
    const restCtx = rest.getContext("2d")
    if (!restCtx) return
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const pointer = window.matchMedia(pointerPreference)
    const mobileReveal = window.matchMedia("(max-width: 760px)")
    let visible = typeof IntersectionObserver === "undefined"
    let hovered = false
    let leg: IdleLeg | null = null
    let lastIdleDraw = 0
    let idleClock = 0
    let lastStop = -1
    const controller = new AbortController()
    const target: Intent = { x: 0, y: 0, alpha: 0 }
    const at: Intent = { x: 0, y: 0, alpha: 0 }
    let field: Grid | null = null
    let loading = false
    let failed = false
    let frame = 0
    let amplitudeVelocity = 0
    let desktopHoverBlend = 0
    let driftX = 0
    let driftY = 0
    let scale = 1
    let painted = false
    let cyberRequested = false
    let cyberReady = false
    let oldPatch: Patch | null = null

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      at.alpha = target.alpha = 0
      lastIdleDraw = 0
      amplitudeVelocity = driftX = driftY = desktopHoverBlend = 0
      painted = false
      oldPatch = null
      delete wrapper!.dataset.portraitActive
      delete wrapper!.dataset.portraitReveal
      delete wrapper!.dataset.portraitMotion
      ctx!.clearRect(0, 0, extent, extent)
    }

    function restore(patch: Patch) {
      const d = canvas!.width / extent
      const x = Math.floor(patch.left * d), y = Math.floor(patch.top * d)
      const w = Math.ceil(patch.right * d) - x, h = Math.ceil(patch.bottom * d) - y
      if (w < 1 || h < 1) return
      // Restore exact pixels from the one scaled image. Re-sampling each dirty
      // rectangle independently can introduce a visible grid along its edge.
      ctx!.save()
      ctx!.setTransform(1, 0, 0, 1, 0, 0)
      ctx!.clearRect(x, y, w, h)
      ctx!.drawImage(rest, x, y, w, h, x, y, w, h)
      ctx!.restore()
    }

    function nextLeg(x?: number, y?: number): IdleLeg {
      let pick = Math.floor(Math.random() * (idleStops.length - (lastStop < 0 ? 0 : 1)))
      if (lastStop >= 0 && pick >= lastStop) pick++
      lastStop = pick
      const [cx, cy] = idleStops[pick]
      const toX = extent * (cx + (Math.random() - .5) * .055)
      const toY = extent * (cy + (Math.random() - .5) * .055)
      return {
        fromX: x ?? toX, fromY: y ?? toY, toX, toY,
        elapsed: 0, duration: 2700 + Math.random() * 2300,
      }
    }

    function wander(now: number) {
      const elapsed = lastIdleDraw ? Math.min(55, now - lastIdleDraw) : 0
      lastIdleDraw = now
      idleClock += elapsed
      if (!leg) {
        const start = { toX: extent * .57, toY: extent * .40 }
        leg = nextLeg(at.alpha ? at.x : start.toX, at.alpha ? at.y : start.toY)
      }
      leg.elapsed += elapsed
      if (leg.elapsed >= leg.duration) leg = nextLeg(leg.toX, leg.toY)
      const t = leg.elapsed / leg.duration
      const travel = t * t * (3 - 2 * t)
      target.x = leg.fromX + (leg.toX - leg.fromX) * travel
      target.y = leg.fromY + (leg.toY - leg.fromY) * travel
      target.alpha = .32 + Math.sin(idleClock / 840) * .075
      if (!at.alpha) { at.x = target.x; at.y = target.y }
    }

    const running = () => visible && motion.matches && !document.hidden &&
      !document.documentElement.hasAttribute("data-page-scrolling")

    function render(now: number) {
      frame = 0
      if (!running() || !field || !photo?.complete || !photo.naturalWidth) return
      if (!hovered) {
        // The slow automatic brush doesn't need full-rate canvas paints.
        if (lastIdleDraw && now - lastIdleDraw < (pointer.matches ? 1000 / 30 : 1000 / 23)) return wake()
        wander(now)
      }
      driftX = (driftX + (target.x - at.x) * .19) * .62
      driftY = (driftY + (target.y - at.y) * .19) * .62
      at.x += driftX
      at.y += driftY
      amplitudeVelocity = (amplitudeVelocity + (target.alpha - at.alpha) * .15) * .74
      at.alpha += amplitudeVelocity
      if (Math.abs(at.alpha) < .008 && Math.abs(amplitudeVelocity) < .008 && !target.alpha) return reset()
      const response = Math.max(0, Math.min(1, at.alpha))
      const stretch = Math.max(-.12, Math.min(1.13, at.alpha))

      // Repaint only the changed patch, then lift real stars out of the base.
      const mobile = mobileReveal.matches
      const automaticMobile = !hovered && mobile
      desktopHoverBlend += ((hovered ? 1 : 0) - desktopHoverBlend) * .17
      const radius = automaticMobile ? Math.min(270, Math.max(202, 154 / scale)) : Math.min(238, Math.max(166, 130 / scale))
      const lens = radius * .73
      // Widen only the feathered window on desktop. The star displacement
      // itself stays localized, and the window narrows smoothly on hover.
      const desktopIdleRadius = Math.min(315, Math.max(228, 155 / scale))
      const revealRadius = mobile
        ? lens * (automaticMobile ? 1.13 : 1.04)
        : desktopIdleRadius + (lens * 1.04 - desktopIdleRadius) * desktopHoverBlend
      const pad = Math.max(radius + 82, revealRadius + 2)
      const patch = {
        left: Math.max(0, Math.floor(at.x - pad)), top: Math.max(0, Math.floor(at.y - pad)),
        right: Math.min(extent, Math.ceil(at.x + pad)), bottom: Math.min(extent, Math.ceil(at.y + pad)),
      }
      if (!painted) {
        rest.width = rest.height = canvas!.width
        restCtx!.imageSmoothingQuality = "high"
        restCtx!.drawImage(photo, 0, 0, rest.width, rest.height)
        restore({left:0,top:0,right:extent,bottom:extent})
        painted = true
      } else if (oldPatch) {
        restore({
          left:Math.min(oldPatch.left,patch.left),top:Math.min(oldPatch.top,patch.top),
          right:Math.max(oldPatch.right,patch.right),bottom:Math.max(oldPatch.bottom,patch.bottom),
        })
      }
      oldPatch = patch

      const minRow = Math.max(0, Math.floor((at.y - radius) / tile))
      const maxRow = Math.min(tiles - 1, Math.floor((at.y + radius) / tile))
      const minCol = Math.max(0, Math.floor((at.x - radius) / tile))
      const maxCol = Math.min(tiles - 1, Math.floor((at.x + radius) / tile))
      const flying: Flying[] = []
      const fragments: Fragment[] = []
      const cell = 18
      const lensStrain = Math.hypot(driftX, driftY)
      const pxRatio = canvas!.width / extent
      const cutoutGroups: Star[][] = [[], [], [], [], [], []]
      // Shift chunks from the real portrait, rather than just drawing sparks over it.
      // A fixed lattice avoids flicker as the cursor moves across the face.
      for (let sy = Math.max(0, Math.floor((at.y - lens) / cell) * cell); sy < Math.min(extent, at.y + lens); sy += cell) {
        for (let sx = Math.max(0, Math.floor((at.x - lens) / cell) * cell); sx < Math.min(extent, at.x + lens); sx += cell) {
          const dx = sx + cell / 2 - at.x, dy = sy + cell / 2 - at.y
          const distance = Math.hypot(dx, dy), n = distance / lens
          if (n > .98) continue
          const weight = (1 - n) ** 1.32
          const id = (sx / cell * 73 + sy / cell * 151) % 59
          const jitter = (id - 29) / 29
          const spin = stretch * weight * (.26 + jitter * .16)
          const kick = stretch * weight * (68 + jitter * 19)
          const side = cell - .35 - response * weight * 4
          const x = sx + (dx * kick / Math.max(distance, 12) - dy * spin) - driftX * weight * .28
          const y = sy + (dy * kick / Math.max(distance, 12) + dx * spin) - driftY * weight * .28
          // Zero slope at the outside of the brush; no hard circular boundary.
          const fade = (1 - n) ** 2 * (1 + 2 * n)
          fragments.push({sx,sy,x,y,side,opacity: response * fade * .84})
        }
      }
      for (let row = minRow; row <= maxRow; row++) for (let col = minCol; col <= maxCol; col++) {
        for (const p of field[row * tiles + col]) {
          const dx = p.x - at.x, dy = p.y - at.y
          const distance = Math.hypot(dx, dy)
          const n = distance / radius
          if (n >= 1) continue
          const strength = (1 - n) ** 1.24
          const wave = 67 + Math.cos(n * 10.5) * 10 + Math.min(7, lensStrain * .12)
          const spread = stretch * strength * wave / Math.max(distance, 9)
          const swirl = stretch * strength * .19
          const x = p.x + dx * spread - dy * swirl, y = p.y + dy * spread + dx * swirl
          // Position and return movement are applied to the dots themselves, not a glow.
          flying.push({point:p,x,y,strength})
          const band = Math.min(cutoutGroups.length - 1, Math.floor(strength * cutoutGroups.length))
          if (band > 0) cutoutGroups[band].push(p)
        }
      }
      ctx!.globalCompositeOperation = "destination-out"
      if (cyberReady && response > .012) {
        const idleReveal = !hovered || !mobile
        const idleBoost = mobile ? 1 : 1 - desktopHoverBlend
        const reveal = idleReveal
          ? Math.min(mobile ? .74 : 1, response * (1 + idleBoost * (mobile ? .68 : .72)))
          : response
        const feather = ctx!.createRadialGradient(at.x, at.y, 0, at.x, at.y, revealRadius)
        feather.addColorStop(0, "rgba(0,0,0,.97)")
        feather.addColorStop(.33, "rgba(0,0,0,.87)")
        feather.addColorStop(.70, "rgba(0,0,0,.25)")
        feather.addColorStop(1, "rgba(0,0,0,0)")
        ctx!.fillStyle = feather
        ctx!.globalAlpha = reveal
        ctx!.fillRect(at.x-revealRadius, at.y-revealRadius, revealRadius*2, revealRadius*2)
        cyber!.style.setProperty("--cyber-x", `${at.x / extent * 100}%`)
        cyber!.style.setProperty("--cyber-y", `${at.y / extent * 100}%`)
        cyber!.style.setProperty("--cyber-radius", `${revealRadius * scale}px`)
        cyber!.style.setProperty("--cyber-strength", String(Math.min(1, reveal * (1 + (idleReveal ? idleBoost * .17 : 0)))))
        wrapper!.dataset.portraitReveal = "true"
      } else {
        delete wrapper!.dataset.portraitReveal
      }
      ctx!.fillStyle = "#000"
      // Far-away stars keep their original opacity. Previously all source
      // points were cut out at one opacity up to a sharp circular edge.
      for (let i = 1; i < cutoutGroups.length; i++) {
        ctx!.beginPath()
        for (const p of cutoutGroups[i]) {
          ctx!.moveTo(p.x + 1.55, p.y)
          ctx!.arc(p.x, p.y, 1.55, 0, Math.PI * 2)
        }
        ctx!.globalAlpha = response * .58 * i / (cutoutGroups.length - 1)
        ctx!.fill()
      }
      // Cut all source fragments before painting any sharded pieces, so overlap
      // does not punch a hole in a fragment that has already flown out.
      for (const {sx,sy,opacity} of fragments) {
        ctx!.globalAlpha = opacity
        ctx!.fillRect(sx, sy, cell + .35, cell + .35)
      }
      ctx!.globalCompositeOperation = "source-over"
      ctx!.imageSmoothingEnabled = false
      for (const {sx,sy,x,y,side,opacity} of fragments) {
        ctx!.globalAlpha = opacity * .92
        ctx!.drawImage(rest, sx * pxRatio, sy * pxRatio, cell * pxRatio, cell * pxRatio, x, y, side, side)
      }
      ctx!.imageSmoothingEnabled = true
      for (const {point:p,x,y,strength} of flying) {
        const dot = 1.42 + strength * response * 1.95
        ctx!.fillStyle = p.color
        ctx!.globalAlpha = response * p.opacity * strength ** .58
        ctx!.fillRect(x - dot / 2, y - dot / 2, dot, dot)
        if (p.ray && strength > .4) {
          const tail = 2.4 + strength * 3.5
          ctx!.fillRect(x - tail, y - .35, tail * 2, .7)
          ctx!.fillRect(x - .35, y - tail, .7, tail * 2)
        }
      }
      ctx!.globalAlpha = 1
      wrapper!.dataset.portraitActive = "true"
      const mode = hovered ? "hover" : "idle"
      if (wrapper!.dataset.portraitMotion !== mode) wrapper!.dataset.portraitMotion = mode
      if (!hovered || (!mobile && desktopHoverBlend < .992) || !target.alpha || Math.abs(at.x - target.x) + Math.abs(at.y - target.y) > .32 ||
        Math.abs(at.alpha - target.alpha) > .009 || Math.abs(amplitudeVelocity) > .007 ||
        Math.abs(driftX) + Math.abs(driftY) > .22) wake()
    }

    function wake() {
      if (!frame && running() && field) frame = requestAnimationFrame(render)
    }
    function fit() {
      if (!canvas || !photo?.complete || !photo.naturalWidth) return false
      const width = canvas.clientWidth
      if (!width) return false
      scale = width / extent
      const pixels = Math.min(extent * 1.25, Math.round(width * Math.min(devicePixelRatio, pointer.matches ? 1.75 : 1.18)))
      if (canvas.width !== pixels || canvas.height !== pixels) {
        painted = false
        oldPatch = null
        canvas.width = canvas.height = pixels
        ctx!.setTransform(pixels / extent, 0, 0, pixels / extent, 0, 0)
      }
      return true
    }
    function loadField() {
      if (field) return wake()
      if (loading || failed) return
      loading = true
      fetch("/images/about/emjay-portrait-stars-v2.bin", { signal: controller.signal })
        .then(result => {
          if (!result.ok) throw new Error("Portrait motion data unavailable")
          return result.arrayBuffer()
        })
        .then(data => {
          if (controller.signal.aborted) return
          field = unpack(data)
          if (!field.length) { field = null; failed = true }
          wake()
        })
        .catch(() => { if (!controller.signal.aborted) failed = true })
        .finally(() => { loading = false })
    }
    function move(x: number, y: number) {
      if (!motion.matches || !pointer.matches || !running() || failed || !fit()) return
      hovered = true
      if (!at.alpha) { at.x = x; at.y = y }
      target.x = x; target.y = y; target.alpha = 1
      loadCyber()
      loadField()
    }
    function loadCyber() {
      if (cyberRequested || !cyber) return
      cyberRequested = true
      cyber.src = cyberPortrait
      cyber.decode()
        .then(() => {
          if (controller.signal.aborted) return
          cyberReady = true
          wake()
        })
        .catch(() => { /* Keep the original portrait if the optional layer is unavailable. */ })
    }
    function leave() {
      if (!hovered) return
      hovered = false
      leg = nextLeg(at.x, at.y)
      lastIdleDraw = 0
      wake()
    }
    function sync() {
      if (!motion.matches || !visible || document.hidden) {
        hovered = false
        reset()
        return
      }
      if (!pointer.matches) leave()
      if (!running()) {
        cancelAnimationFrame(frame)
        frame = 0
        lastIdleDraw = 0
        return
      }
      if (fit()) {
        loadCyber()
        loadField()
      }
    }
    const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .18
      sync()
    }, { threshold: [0, .18] })
    observer?.observe(wrapper)
    const resizer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(sync)
    resizer?.observe(wrapper)
    control.current = { move, leave }
    motion.addEventListener("change", sync)
    pointer.addEventListener("change", sync)
    mobileReveal.addEventListener("change", sync)
    photo.addEventListener("load", sync)
    document.addEventListener("visibilitychange", sync)
    document.addEventListener("portfolio:scrollstate", sync)
    if (!resizer) window.addEventListener("resize", sync, { passive: true })
    sync()
    return () => {
      controller.abort()
      reset()
      observer?.disconnect()
      resizer?.disconnect()
      motion.removeEventListener("change", sync)
      pointer.removeEventListener("change", sync)
      mobileReveal.removeEventListener("change", sync)
      photo.removeEventListener("load", sync)
      document.removeEventListener("visibilitychange", sync)
      document.removeEventListener("portfolio:scrollstate", sync)
      window.removeEventListener("resize", sync)
      control.current = { move() {}, leave() {} }
    }
  }, [])

  function track(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    control.current.move((event.clientX - rect.left) / rect.width * extent, (event.clientY - rect.top) / rect.height * extent)
  }

  return <div className={styles.portraitArt} ref={art} onPointerEnter={track} onPointerMove={track} onPointerLeave={() => control.current.leave()}>
    <Image className={styles.portraitBase} ref={source} src={src} alt={alt} width={extent} height={extent}
      sizes="(max-width: 760px) 94vw, (max-width: 1152px) 55vw, 672px" quality={86} priority />
    {/* Decorative; loaded only for a visible, animated portrait. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className={styles.portraitUnderlay} ref={underlay} data-cyber-layer
      alt="" aria-hidden="true" width={extent} height={extent} draggable={false} />
    <canvas className={styles.portraitSparks} aria-hidden="true" ref={surface} data-portrait-sparks />
  </div>
}
