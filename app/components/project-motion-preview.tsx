"use client"

import { Pause, Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { ProjectPreview } from "@/lib/project-previews"
import styles from "./project-motion-preview.module.css"

type Card = { ratio: number; activate: (allowed: boolean) => void }
let observer: IntersectionObserver | undefined
const cards = new Map<HTMLVideoElement, Card>()

function observeCard(element: HTMLVideoElement, activate: Card["activate"]) {
  const update = () => {
    let best: Card | undefined
    for (const card of cards.values()) {
      if (card.ratio >= .35 && (!best || card.ratio >= best.ratio)) best = card
    }
    for (const card of cards.values()) card.activate(card === best)
  }
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const card = cards.get(entry.target as HTMLVideoElement)
      if (card) card.ratio = entry.intersectionRatio
    }
    update()
  }, { threshold: [0, .35, .55, .75, .95, 1] })
  cards.set(element, { ratio: 0, activate })
  observer.observe(element)
  return () => {
    observer?.unobserve(element)
    cards.delete(element)
    if (!cards.size) {
      observer?.disconnect()
      observer = undefined
    } else update()
  }
}

export function ProjectMotionPreview({ clip, hero = false, fa = false }: {
  clip: ProjectPreview
  hero?: boolean
  fa?: boolean
}) {
  const video = useRef<HTMLVideoElement>(null)
  const controls = useRef<() => void>(() => {})
  const [present, setPresent] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = video.current
    if (!el) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const mobile = window.matchMedia("(max-width: 700px)")
    let allowed = false
    let blocked = false
    let optedIn = false
    let manuallyPaused = false
    let complete = false
    let mp4 = false
    let error = false
    let source: string | undefined
    let pending = false
    let disposed = false
    let release: ReturnType<typeof setTimeout> | undefined
    const asset = () => (mobile.matches && clip.mobile ? clip.mobile : clip)
    const detach = () => {
      if (!el.hasAttribute("src")) return
      el.removeAttribute("src")
      el.load()
      source = undefined
      setPresent(false)
    }
    const show = () => { setPresent(true); setPlaying(true) }
    const pause = () => setPlaying(false)
    const sync = (gesture = false) => {
      if (disposed) return
      clearTimeout(release)
      if (!allowed || document.hidden || manuallyPaused || (!optedIn && motion.matches) || (blocked && !gesture) || error) {
        el.pause()
        if (!allowed && !hero) release = setTimeout(detach, 650)
        return
      }
      if (!hero && complete) return
      const media = asset()
      const choice = !mp4 && el.canPlayType('video/webm; codecs="vp9"') ? media.webm : media.src
      if (source !== choice) {
        el.pause()
        el.defaultMuted = true
        el.muted = true
        el.src = choice
        source = choice
      }
      if (pending || !el.paused) return
      pending = true
      void el.play().catch((e: DOMException) => {
        if (!disposed && e.name === "NotAllowedError") blocked = true
      }).finally(() => { pending = false })
    }
    const ended = () => { if (!hero) complete = true; setPlaying(false) }
    // Cards are unattended teasers. Keep longer loops on the case page,
    // where the user has an explicit pause control.
    const onCardTime = () => {
      if (el.currentTime < (clip.teaserSeconds ?? 4.6)) return
      complete = true
      el.pause()
    }
    const onError = () => {
      if (!source) return
      if (source === asset().webm && !mp4) {
        mp4 = true
        pending = false
        sync()
      } else {
        error = true
        setFailed(true)
        detach()
      }
    }
    const visible = (active: boolean) => {
      if (allowed === active) return
      allowed = active
      if (!active && !hero) {
        if (complete && el.readyState >= 1) el.currentTime = 0
        complete = false
      }
      sync()
    }
    const onVisibility = () => sync()
    const onResize = () => {
      pending = false
      blocked = false
      mp4 = false
      error = false
      complete = false
      setFailed(false)
      detach()
      sync()
    }
    controls.current = () => {
      if (!el.paused && !el.ended) {
        manuallyPaused = true
        el.pause()
        return
      }
      allowed = true
      blocked = false
      error = false
      optedIn = true
      manuallyPaused = false
      setFailed(false)
      sync(true)
    }
    let disposeObserver: (() => void) | undefined
    if ("IntersectionObserver" in window) {
      if (hero) {
        const io = new IntersectionObserver(([entry]) => visible(entry.isIntersecting && entry.intersectionRatio >= .22), { threshold: [0, .22] })
        io.observe(el)
        disposeObserver = () => io.disconnect()
      } else disposeObserver = observeCard(el, visible)
    } else if (hero) visible(true)
    el.addEventListener("playing", show)
    el.addEventListener("pause", pause)
    el.addEventListener("ended", ended)
    if (!hero) el.addEventListener("timeupdate", onCardTime)
    el.addEventListener("error", onError)
    mobile.addEventListener("change", onResize)
    motion.addEventListener("change", onVisibility)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      disposed = true
      clearTimeout(release)
      disposeObserver?.()
      el.removeEventListener("playing", show)
      el.removeEventListener("pause", pause)
      el.removeEventListener("ended", ended)
      if (!hero) el.removeEventListener("timeupdate", onCardTime)
      el.removeEventListener("error", onError)
      el.pause()
      el.removeAttribute("src")
      el.load()
      mobile.removeEventListener("change", onResize)
      motion.removeEventListener("change", onVisibility)
      document.removeEventListener("visibilitychange", onVisibility)
      controls.current = () => {}
    }
  }, [clip, hero])

  const label = playing ? (fa ? "مکث پیش‌نمایش" : "Pause preview") : (fa ? "پخش پیش‌نمایش" : "Play preview")
  return (
    <div className={styles.overlay} data-motion-preview={hero ? "hero" : "card"} data-portrait={Boolean(clip.mobile)} data-present={present}>
      <video aria-hidden="true" ref={video} muted playsInline preload="none" loop={hero} tabIndex={-1} />
      {hero && (
        <button type="button" className={styles.control} aria-label={label} title={label} onClick={() => controls.current()}>
          {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
        </button>
      )}
      {hero && failed && <span className="sr-only" role="status">{fa ? "ویدیو باز نشد. تصویر پروژه نمایش داده می‌شود." : "The video could not load. The project screenshot is shown instead."}</span>}
    </div>
  )
}

export function ProjectMotionPoster({ clip, alt, eager = false }: {
  clip: ProjectPreview
  alt: string
  eager?: boolean
}) {
  return (
    <picture className={styles.poster} data-portrait={Boolean(clip.mobile)}>
      {clip.mobile && <source media="(max-width: 700px)" srcSet={clip.mobile.poster} />}
      {/* The motion encoder already sizes and optimizes both WebP posters. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={clip.poster} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  )
}
