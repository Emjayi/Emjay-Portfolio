"use client"

import Image from "next/image"
import { useEffect, useRef, type PointerEvent } from "react"
import styles from "./about.module.css"

const extent = 1008
const tile = 72
const tiles = Math.ceil(extent / tile)
const motionPreference = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)"
type Star = { x: number; y: number; color: string; opacity: number; ray: boolean }
type Grid = Star[][]
type Intent = { x: number; y: number; alpha: number }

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
  const control = useRef({ move: (_x: number, _y: number) => {}, leave: () => {} })
  useEffect(() => {
    const canvas = surface.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const enabled = window.matchMedia(motionPreference)
    const controller = new AbortController()
    const target: Intent = { x: 0, y: 0, alpha: 0 }
    const at: Intent = { x: 0, y: 0, alpha: 0 }
    let field: Grid | null = null
    let loading = false
    let failed = false
    let frame = 0
    let scale = 1

    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      at.alpha = 0
      ctx!.clearRect(0, 0, extent, extent)
    }

    function render() {
      frame = 0
      if (!enabled.matches || document.hidden || !field || !canvas) return reset()
      at.x += (target.x - at.x) * .22
      at.y += (target.y - at.y) * .22
      at.alpha += (target.alpha - at.alpha) * (target.alpha ? .22 : .17)
      ctx!.clearRect(0, 0, extent, extent)
      if (at.alpha < .012 && target.alpha === 0) { at.alpha = 0; return }
      const radius = Math.min(175, Math.max(102, 84 / scale))
      const minRow = Math.max(0, Math.floor((at.y - radius) / tile))
      const maxRow = Math.min(tiles - 1, Math.floor((at.y + radius) / tile))
      const minCol = Math.max(0, Math.floor((at.x - radius) / tile))
      const maxCol = Math.min(tiles - 1, Math.floor((at.x + radius) / tile))
      for (let row = minRow; row <= maxRow; row++) for (let col = minCol; col <= maxCol; col++) {
        for (const p of field[row * tiles + col]) {
          const dx = p.x - at.x, dy = p.y - at.y
          const distance = Math.hypot(dx, dy)
          if (distance >= radius) continue
          const closeness = (1 - distance / radius) ** 1.45
          const scatter = Math.sin(distance * .061) * 2.8 + 4.4
          const shift = at.alpha * closeness * scatter / Math.max(distance, 10)
          const x = p.x + dx * shift, y = p.y + dy * shift
          const dot = 1.1 + closeness * .85
          ctx!.fillStyle = p.color
          ctx!.globalAlpha = at.alpha * p.opacity * (.12 + .88 * closeness)
          ctx!.fillRect(x - dot / 2, y - dot / 2, dot, dot)
          if (p.ray && closeness > .38) {
            const ray = 3 + closeness * 3.8
            ctx!.fillRect(x - ray, y - .35, ray * 2, .7)
            ctx!.fillRect(x - .35, y - ray, .7, ray * 2)
          }
        }
      }
      ctx!.globalAlpha = 1
      if (Math.abs(at.x - target.x) + Math.abs(at.y - target.y) > .32 ||
        Math.abs(at.alpha - target.alpha) > .012) wake()
    }

    function wake() {
      if (!frame && enabled.matches && !document.hidden && field) frame = requestAnimationFrame(render)
    }
    function move(x: number, y: number) {
      if (!enabled.matches || document.hidden || failed || !canvas) return
      const width = canvas.clientWidth
      if (!width) return
      scale = width / extent
      const pixels = Math.min(extent * 1.25, Math.round(width * Math.min(devicePixelRatio, 1.75)))
      if (canvas.width !== pixels) {
        canvas.width = canvas.height = pixels
        ctx!.setTransform(pixels / extent, 0, 0, pixels / extent, 0, 0)
      }
      if (!at.alpha) { at.x = x; at.y = y }
      target.x = x; target.y = y; target.alpha = 1
      if (field) return wake()
      if (loading) return
      loading = true
      fetch("/images/about/emjay-fine-stars.bin", { signal: controller.signal })
        .then(result => {
          if (!result.ok) throw new Error("Portrait hover data unavailable")
          return result.arrayBuffer()
        })
        .then(data => { field = unpack(data); if (!field.length) { field = null; failed = true } if (target.alpha) wake() })
        .catch(() => { failed = true })
        .finally(() => { loading = false })
    }
    function leave() { target.alpha = 0; wake() }
    function sync() { target.alpha = 0; reset() }
    control.current = { move, leave }
    enabled.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      controller.abort()
      reset()
      enabled.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      control.current = { move() {}, leave() {} }
    }
  }, [])

  function track(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    control.current.move((event.clientX - rect.left) / rect.width * extent, (event.clientY - rect.top) / rect.height * extent)
  }

  return <div className={styles.portraitArt} onPointerEnter={track} onPointerMove={track} onPointerLeave={() => control.current.leave()}>
    <Image src={src} alt={alt} width={extent} height={extent}
      sizes="(max-width: 760px) 90vw, (max-width: 1152px) 55vw, 672px" quality={86} priority />
    <canvas className={styles.portraitSparks} aria-hidden="true" ref={surface} data-portrait-sparks />
  </div>
}
