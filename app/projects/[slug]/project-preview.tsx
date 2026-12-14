"use client"

import { Play } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import type { ProjectPreview } from "@/lib/project-previews"
import styles from "./project.module.css"

export function ProjectPreviewPlayer({ clip, fa, label }: {
  clip: ProjectPreview
  fa: boolean
  label: string
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const description = fa ? clip.description.fa : clip.description.en
  const duration = new Intl.NumberFormat(fa ? "fa-IR" : "en").format(Math.ceil(clip.seconds))

  useEffect(() => {
    const element = video.current
    if (!element) return
    const pause = () => element.pause()
    const onVisibility = () => { if (document.hidden) pause() }
    const observer = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause() })
      : undefined
    observer?.observe(element)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      pause()
      observer?.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  function start() {
    const element = video.current
    if (!element) return
    setFailed(false)
    setStarted(true)
    element.src = clip.src
    element.controls = true
    // Use the click gesture directly so iOS can play inline.
    void element.play().catch(() => { /* Native controls stay available if playback needs another tap. */ })
    element.focus({ preventScroll: true })
  }

  return (
    <figure className={styles.clip} data-project-preview>
      <div className={styles.clipFrame} style={{ aspectRatio: `${clip.width} / ${clip.height}` }}>
        <video
          ref={video}
          poster={clip.poster}
          width={clip.width}
          height={clip.height}
          preload="none"
          playsInline
          muted
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label={label}
          aria-describedby="project-preview-caption"
          onError={() => { setStarted(false); setFailed(true) }}
        />
        {!started && (
          <button className={styles.clipPlay} type="button" onClick={start}>
            <Play size={18} fill="currentColor" aria-hidden />
            <span>
              {failed ? (fa ? "پخش دوباره" : "Try again") : (fa ? "پخش پیش‌نمایش" : "Play preview")}
            </span>
            <small>{duration}{fa ? " ثانیه" : " sec"}</small>
          </button>
        )}
      </div>
      <figcaption id="project-preview-caption">
        {description}
        {failed && (
          <span role="status"> {fa ? "ویدیو باز نشد. می‌توانید تصاویر پروژه را در گالری ببینید." : "The video couldn’t load. The screenshot gallery is still available below."}</span>
        )}
      </figcaption>
    </figure>
  )
}
