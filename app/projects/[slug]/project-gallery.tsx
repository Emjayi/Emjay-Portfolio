"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, Download, Maximize2 } from "lucide-react"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { A11y, Keyboard } from "swiper/modules"
import type { Swiper as SwiperInstance } from "swiper"
import type { ProjectShot } from "@/lib/project-gallery"
import "swiper/css"
import styles from "./project.module.css"

const reducedQuery = "(prefers-reduced-motion: reduce)"
function getReducedMotion() { return window.matchMedia(reducedQuery).matches }
function subscribeToMotion(callback: () => void) {
  const media = window.matchMedia(reducedQuery)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

export function CaseStudyGallery({ shots, fa }: { shots: ProjectShot[]; fa: boolean }) {
  const [swiper, setSwiper] = useState<SwiperInstance>()
  const [active, setActive] = useState(0)
  const strip = useRef<HTMLDivElement>(null)
  const reduced = useSyncExternalStore(subscribeToMotion, getReducedMotion, () => false)
  useEffect(() => {
    const track = strip.current
    const selected = track?.querySelector('button[aria-pressed="true"]')
    if (!track || !selected || track.scrollWidth <= track.clientWidth) return
    const outer = track.getBoundingClientRect()
    const inner = selected.getBoundingClientRect()
    const left = inner.left < outer.left ? inner.left - outer.left : inner.right > outer.right ? inner.right - outer.right : 0
    if (left) track.scrollBy({ left, behavior: reduced ? "auto" : "smooth" })
  }, [active, reduced])

  const current = shots[active] ?? shots[0]
  if (!current) return null
  const label = fa ? "گالری تصاویر پروژه" : "Project screenshot gallery"
  const prev = fa ? "تصویر قبلی" : "Previous screenshot"
  const next = fa ? "تصویر بعدی" : "Next screenshot"
  const digits = new Intl.NumberFormat(fa ? "fa-IR" : "en", { minimumIntegerDigits: 2 })
  return (
    <div className={styles.gallery} role="region" aria-label={label} dir={fa ? "rtl" : "ltr"}>
      <div className={styles.galleryControls}>
        <div className={styles.galleryArrows}>
          {shots.length > 1 && <button type="button" aria-label={prev} disabled={active === 0} onClick={() => swiper?.slidePrev()}>{fa ? <ArrowRight size={17} /> : <ArrowLeft size={17} />}</button>}
          <span className={styles.galleryCount} aria-live="polite" aria-label={fa ? `تصویر ${active + 1} از ${shots.length}` : `Image ${active + 1} of ${shots.length}`}>
            <span>{digits.format(active + 1)}</span> / {digits.format(shots.length)}
          </span>
          {shots.length > 1 && <button type="button" aria-label={next} disabled={active === shots.length - 1} onClick={() => swiper?.slideNext()}>{fa ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}</button>}
        </div>
        <div className={styles.galleryLinks}>
          <a href={current.src} target="_blank" rel="noopener noreferrer" aria-label={fa ? "باز کردن تصویر در اندازهٔ اصلی" : "Open full-size screenshot"}><Maximize2 size={16} /><span>{fa ? "اندازهٔ اصلی" : "Full size"}</span></a>
          <a href={current.src} download aria-label={fa ? "دانلود تصویر اصلی" : "Download original screenshot"}><Download size={16} /><span>{fa ? "دانلود" : "Download"}</span></a>
        </div>
      </div>
      <div className={styles.galleryViewport}>
        <Swiper
          key={fa ? "fa" : "en"}
          modules={[A11y, Keyboard]}
          onSwiper={setSwiper}
          onSlideChange={value => setActive(value.activeIndex)}
          keyboard={{ enabled: shots.length > 1, onlyInViewport: true }}
          a11y={{
            containerRoleDescriptionMessage: fa ? "اسلایدر" : "carousel",
            itemRoleDescriptionMessage: fa ? "تصویر" : "slide",
            slideLabelMessage: fa ? "تصویر {{index}} از {{slidesLength}}" : "{{index}} of {{slidesLength}}",
          }}
          slidesPerView={1}
          spaceBetween={12}
          allowTouchMove={shots.length > 1}
          threshold={6}
          longSwipesRatio={0.28}
          speed={reduced ? 0 : 320}
          watchOverflow
        >
          {shots.map((shot, i) => (
            <SwiperSlide key={shot.src} aria-hidden={i !== active}>
              <div className={styles.slideMedia}>
                {Math.abs(i - active) <= 1 && <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={shot.kind === "mobile" ? "(max-width: 470px) 88vw, 360px" : "(max-width: 740px) 90vw, (max-width: 1230px) 72vw, 910px"} loading="lazy" draggable={false} unoptimized />}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <aside className={styles.galleryMeta} aria-label={fa ? "توضیح و تصاویر بندانگشتی" : "Caption and thumbnails"}>
        {shots.length > 1 && <div className={styles.galleryDots} ref={strip} role="group" aria-label={fa ? "انتخاب تصویر" : "Choose screenshot"}>
          {shots.map((shot, i) => <button type="button" key={shot.src} aria-pressed={i === active} aria-label={fa ? `نمایش تصویر ${digits.format(i + 1)}` : `Show screenshot ${i + 1}`} onClick={() => swiper?.slideTo(i)}><Image src={shot.src} alt="" fill sizes="105px" loading="lazy" /></button>)}
        </div>}
        <p className={styles.galleryCaption}>{current.caption}</p>
      </aside>
    </div>
  )
}
