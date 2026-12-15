"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"
import { createPortal } from "react-dom"
import styles from "./project-navigation.module.css"
import { useLocale } from "./locale-provider"

type Cover = { src: string; rect: DOMRect; radius: string; background: string; name: string }
type Pending = { cover: Cover | null; path: string; timer: number; indicator: number }
const Navigation = createContext<(href: string, link: HTMLAnchorElement) => void>(() => {})

export function ProjectNavigation({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()
  const pending = useRef<Pending | null>(null)
  const cleanup = useRef<(() => void) | null>(null)
  const [loading, setLoading] = useState(false)

  const committedPath = useRef(pathname)
  const finishRouteMotion = useRef<(() => void) | null>(null)

  // Move only the outgoing page. The shared background and the destination
  // are never covered, and a route commit stops the motion before paint.
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    type MovingPiece = { element: HTMLElement; motion: Animation; restorePivot: () => void }
    let moving: MovingPiece[] = []
    let routeTimer = 0
    let safetyTimer = 0
    let noticeTimer = 0
    let pendingLink: HTMLAnchorElement | undefined
    let replay: HTMLAnchorElement | undefined

    const notice = document.createElement("div")
    notice.className = styles.navigationError
    notice.setAttribute("role", "alert")
    notice.setAttribute("dir", locale === "fa" ? "rtl" : "ltr")
    document.body.append(notice)

    function hideNotice() {
      window.clearTimeout(noticeTimer)
      notice.textContent = ""
    }
    function showTimeout() {
      notice.textContent = locale === "fa"
        ? "صفحه باز نشد. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید."
        : "Couldn’t load the page. Check your internet connection and try again."
      noticeTimer = window.setTimeout(hideNotice, 9000)
    }
    function stopVisual() {
      for (const piece of moving) {
        piece.motion.cancel()
        piece.restorePivot()
      }
      moving = []
    }
    function clear() {
      window.clearTimeout(routeTimer)
      window.clearTimeout(safetyTimer)
      pendingLink = undefined
      stopVisual()
    }
    function dispatch(link: HTMLAnchorElement) {
      if (!link.isConnected) return
      replay = link
      try { link.click() } finally { replay = undefined }
    }
    finishRouteMotion.current = clear

    function onLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || document.hidden) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      if (!link || link === replay || link.hasAttribute("download") || (link.target && link.target !== "_self")) return
      const to = new URL(link.href)
      const from = window.location.pathname
      const currentHref = from + window.location.search + window.location.hash
      if (to.origin !== window.location.origin || to.pathname === from || to.pathname.startsWith("/language/")) return

      const main = document.querySelector<HTMLElement>("main")
      const footer = document.getElementById("contacts")
      const mainBounds = main?.getBoundingClientRect()
      const atFooter = !!footer && !!mainBounds && mainBounds.bottom < innerHeight * .4
      const content = atFooter ? footer : main
      const bounds = atFooter ? footer?.getBoundingClientRect() : mainBounds
      const useMotion = !reduced.matches && !!content?.animate && !!bounds
      event.preventDefault()
      event.stopPropagation()
      if (pendingLink === link) return
      clear()
      hideNotice()
      pendingLink = link
      let requested = false

      if (useMotion && content && bounds) {
        // Reverse the title's tilt around the visible middle of the page.
        const visibleMiddle = (Math.max(0, bounds.top) + Math.min(innerHeight, bounds.bottom)) / 2
        // Home's header lives inside <main>. Move its sibling sections rather
        // than the main wrapper so the navigation stays completely still.
        const pieces = content.matches("main.portfolio")
          ? [...content.querySelectorAll<HTMLElement>("[data-home-exit-piece]")].flatMap(element => {
            const rect = element.getBoundingClientRect()
            return rect.bottom >= -30 && rect.top <= innerHeight + 30 ? [{ element, rect }] : []
          })
          : [{ element: content, rect: bounds }]
        const perspective = Math.max(2100, innerHeight * 2.9)
        const step = Math.min(10, Math.max(6, innerHeight * .011))
        const duration = 5000
        // Sample one continuous position/tilt curve with no easing restarts.
        const times = [0]
        for (let ms = 20; ms < 600; ms += 20) times.push(ms)
        for (let ms = 600; ms < 2000; ms += 70) times.push(ms)
        for (let ms = 2000; ms < duration; ms += 260) times.push(ms)
        times.push(duration)
        const frames = times.map(ms => {
          const time = ms / 1000
          const down = 1.75 * step * -Math.expm1(-time / .28) + 4.2 * time / (1 + time / 7)
          const tilt = 9 * Math.expm1(-time / .26)
          return {
            offset: ms / duration,
            transform: `translate3d(0,${down.toFixed(3)}px,0) perspective(${perspective}px) rotateX(${tilt.toFixed(3)}deg)`,
          }
        })
        moving = pieces.map(({ element, rect }) => {
          const prior = element.style.getPropertyValue("transform-origin")
          const priority = element.style.getPropertyPriority("transform-origin")
          const restorePivot = () => {
            if (prior) element.style.setProperty("transform-origin", prior, priority)
            else element.style.removeProperty("transform-origin")
          }
          // Each piece uses the same screen-space hinge as the others.
          element.style.setProperty("transform-origin", `50% ${Math.round(visibleMiddle - rect.top)}px`)
          const motion = element.animate(frames, { duration, easing: "linear", fill: "forwards" })
          motion.id = "portfolio-route-slide-down"
          return { element, motion, restorePivot }
        })
      }

      safetyTimer = window.setTimeout(() => {
        if (window.location.pathname !== from || committedPath.current !== from) { clear(); return }
        const returning = moving.map(piece => ({
          ...piece,
          position: getComputedStyle(piece.element).transform,
        }))
        moving = []
        for (const piece of returning) piece.motion.cancel()
        const currentProject = pending.current
        if (currentProject) {
          window.clearTimeout(currentProject.timer)
          window.clearTimeout(currentProject.indicator)
          pending.current = null
          setLoading(false)
        }
        // A new navigation supersedes the still-pending Next router action.
        // Its late response cannot pull the visitor away after the timeout.
        if (requested) router.replace(currentHref, { scroll: false })
        for (const piece of returning) {
          if (piece.position === "none" || reduced.matches) {
            piece.restorePivot()
            continue
          }
          const motion = piece.element.animate(
            [{ transform: piece.position }, { transform: "none" }],
            { duration: 360, easing: "cubic-bezier(.23,.72,.28,1)" },
          )
          motion.id = "portfolio-route-slide-back"
          const item = { element: piece.element, motion, restorePivot: piece.restorePivot }
          moving.push(item)
          void motion.finished.then(() => {
            if (!moving.includes(item)) return
            item.restorePivot()
            moving = moving.filter(current => current !== item)
          }, () => {})
        }
        showTimeout()
      }, 5000)

      const openDestination = () => {
        pendingLink = undefined
        if (window.location.pathname !== from || !link.isConnected) { clear(); return }
        if (!navigator.onLine) return
        requested = true
        dispatch(link)
      }
      // Give cached pages a visible departure without holding reduced motion.
      if (useMotion) routeTimer = window.setTimeout(openDestination, 132)
      else openDestination()
    }
    function onPreference() {
      if (reduced.matches) stopVisual()
    }

    document.addEventListener("click", onLink, true)
    window.addEventListener("popstate", clear, true)
    window.addEventListener("pageshow", clear)
    reduced.addEventListener("change", onPreference)
    return () => {
      clear()
      finishRouteMotion.current = null
      hideNotice()
      notice.remove()
      document.removeEventListener("click", onLink, true)
      window.removeEventListener("popstate", clear, true)
      window.removeEventListener("pageshow", clear)
      reduced.removeEventListener("change", onPreference)
    }
  }, [locale, router])

  useLayoutEffect(() => {
    if (committedPath.current === pathname) return
    committedPath.current = pathname
    finishRouteMotion.current?.()
  }, [pathname])

  useEffect(() => {
    const reset = () => {
      if (pending.current) {
        window.clearTimeout(pending.current.timer)
        window.clearTimeout(pending.current.indicator)
        pending.current = null
      }
      cleanup.current?.()
      cleanup.current = null
    }
    const restore = () => { reset(); setLoading(false) }
    window.addEventListener("popstate", restore)
    return () => { window.removeEventListener("popstate", restore); reset() }
  }, [])

  useLayoutEffect(() => {
    const request = pending.current
    if (!request || pathname !== request.path) return
    pending.current = null
    window.clearTimeout(request.timer)
    window.clearTimeout(request.indicator)
    const source = request.cover
    const target = source && document.querySelector<HTMLElement>(`[data-project-media="${source.name}"]`)
    if (!source || !target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoading(false)
      return
    }

    const destination = target.getBoundingClientRect()
    if (!destination.width || !destination.height || !source.rect.width || !source.rect.height) {
      setLoading(false)
      return
    }

    const dx = source.rect.left - destination.left
    const dy = source.rect.top - destination.top
    const sx = source.rect.width / destination.width
    const sy = source.rect.height / destination.height
    const initialTransform = `translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`
    // One layout read on commit; the cover move is then a compositor transform.
    // Keep the existing cover morph and do not freeze the old page while fetching.
    const overlay = document.createElement("div")
    overlay.className = styles.morph
    overlay.setAttribute("aria-hidden", "true")
    Object.assign(overlay.style, {
      left: `${destination.left}px`, top: `${destination.top}px`,
      width: `${destination.width}px`, height: `${destination.height}px`,
      borderRadius: getComputedStyle(target).borderRadius || source.radius,
      background: source.background,
      transformOrigin: "0 0",
      transform: initialTransform,
    })
    const image = document.createElement("img")
    image.src = source.src
    image.alt = ""
    overlay.append(image)
    document.body.append(overlay)
    const previousVisibility = target.style.visibility
    target.style.visibility = "hidden"
    let cancelled = false
    let animation: Animation | undefined
    let decodeTimer: number | undefined
    let completeDecodeWait: (() => void) | undefined
    function finish() {
      if (cancelled) return
      cancelled = true
      animation?.cancel()
      window.clearTimeout(decodeTimer)
      completeDecodeWait?.()
      overlay.remove()
      target!.style.visibility = previousVisibility
      setLoading(false)
    }
    cleanup.current = finish
    const frame = requestAnimationFrame(() => {
      if (cancelled) return
      animation = overlay.animate([
        { transform: initialTransform },
        { transform: "translate3d(0,0,0) scale(1)" },
      ], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" })
      const targetImage = target.querySelector("img")
      const decoded = targetImage?.decode().catch(() => {}) ?? Promise.resolve()
      const decodeLimit = new Promise<void>(resolve => {
        completeDecodeWait = resolve
        decodeTimer = window.setTimeout(resolve, 650)
      })
      void Promise.all([animation.finished.catch(() => {}), Promise.race([decoded, decodeLimit])]).then(() => {
        window.clearTimeout(decodeTimer)
        if (!cancelled) finish()
      })
    })
    return () => {
      cancelAnimationFrame(frame)
      finish()
      cleanup.current = null
    }
  }, [pathname])

  function navigate(href: string, link: HTMLAnchorElement) {
    const path = new URL(href, window.location.href).pathname
    if (path === pathname) { router.push(href); return }
    cleanup.current?.()
    if (pending.current) {
      window.clearTimeout(pending.current.timer)
      window.clearTimeout(pending.current.indicator)
    }
    const media = link.parentElement?.querySelector<HTMLElement>("[data-project-media]")
    const image = media?.querySelector("img")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const cover = media && image?.complete && image.naturalWidth && !reduced ? {
      src: image.currentSrc || image.src, rect: media.getBoundingClientRect(),
      radius: getComputedStyle(media).borderRadius, background: getComputedStyle(media).backgroundColor,
      name: media.dataset.projectMedia!,
    } : null
    const indicator = window.setTimeout(() => setLoading(true), 150)
    const timer = window.setTimeout(() => { pending.current = null; setLoading(false) }, 15000)
    pending.current = { cover, path, timer, indicator }
    router.push(href)
  }

  return <Navigation.Provider value={navigate}>
    {children}
    {loading && createPortal(<div className={styles.loading} role="status" aria-live="polite">
      <span className={styles.progress} aria-hidden="true" />
      <span className={styles.label}><span className={styles.spinner} aria-hidden="true" /> {locale === "fa" ? "در حال باز کردن پروژه…" : "Opening project…"}</span>
    </div>, document.body)}
  </Navigation.Provider>
}

export function ProjectLink({
  href, onClick, onMouseEnter, onFocus, onMouseLeave, onBlur, prefetch, ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const navigate = useContext(Navigation)
  const router = useRouter()
  const timer = useRef<number>()
  const warmed = useRef("")
  const cancel = () => window.clearTimeout(timer.current)
  useEffect(() => () => window.clearTimeout(timer.current), [href])

  function warm() {
    cancel()
    if (prefetch === false || warmed.current === href) return
    const network = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (network?.saveData || /2g/.test(network?.effectiveType ?? "")) return
    timer.current = window.setTimeout(() => {
      warmed.current = href
      router.prefetch(href)
    }, 170)
  }

  return <Link {...props} href={href} prefetch={false}
    onMouseEnter={event => { onMouseEnter?.(event); warm() }}
    onMouseLeave={event => { onMouseLeave?.(event); cancel() }}
    onFocus={event => { onFocus?.(event); warm() }}
    onBlur={event => { onBlur?.(event); cancel() }}
    onClick={event => {
      onClick?.(event)
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target === "_blank") return
      event.preventDefault()
      cancel()
      navigate(href, event.currentTarget)
    }} />
}
