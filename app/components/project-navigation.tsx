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

  // Keep a viewport transition layer alive across route commits. The outgoing
  // page can be replaced by Next immediately, but the fade won't disappear.
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const veil = document.createElement("div")
    veil.className = styles.exitVeil
    veil.setAttribute("aria-hidden", "true")
    document.body.append(veil)

    let veilMotion: Animation | undefined
    let exitMotion: Animation | undefined
    let routeTimer = 0
    let safetyTimer = 0
    let pendingLink: HTMLAnchorElement | undefined
    let replay: HTMLAnchorElement | undefined
    let waitingForRoute = false

    function clear() {
      window.clearTimeout(routeTimer)
      window.clearTimeout(safetyTimer)
      pendingLink = undefined
      waitingForRoute = false
      veilMotion?.cancel()
      exitMotion?.cancel()
      veilMotion = undefined
      exitMotion = undefined
    }
    function dispatch(link: HTMLAnchorElement) {
      if (!link.isConnected) return
      replay = link
      try { link.click() } finally { replay = undefined }
    }
    function reveal() {
      if (!waitingForRoute) return
      const opacity = getComputedStyle(veil).opacity
      clear()
      veilMotion = veil.animate([{ opacity }, { opacity: 0 }], { duration: 190, easing: "ease-out" })
      veilMotion.id = "portfolio-route-reveal"
    }
    finishRouteMotion.current = reveal

    function onLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches || document.hidden || !veil.animate) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      if (!link || link === replay || link.hasAttribute("download") || (link.target && link.target !== "_self")) return
      const to = new URL(link.href)
      const from = window.location.pathname
      if (to.origin !== window.location.origin || to.pathname === from || to.pathname.startsWith("/language/")) return

      event.preventDefault()
      event.stopPropagation()
      if (pendingLink === link) return
      clear()
      pendingLink = link

      const main = document.querySelector<HTMLElement>("main")
      const footer = document.getElementById("contacts")
      const content = main && footer && main.getBoundingClientRect().bottom < innerHeight * .4 ? footer : main
      const ease = "cubic-bezier(.32,.05,.4,1)"
      veilMotion = veil.animate([{ opacity: 0 }, { opacity: .46 }], { duration: 165, easing: ease, fill: "forwards" })
      veilMotion.id = "portfolio-route-veil"
      if (content) {
        exitMotion = content.animate(
          [{ opacity: 1, translate: "0 0" }, { opacity: .64, translate: "0 -8px" }],
          { duration: 165, easing: ease, fill: "forwards" },
        )
        exitMotion.id = "portfolio-route-exit"
      }
      routeTimer = window.setTimeout(() => {
        pendingLink = undefined
        if (window.location.pathname !== from || !link.isConnected) { clear(); return }
        waitingForRoute = true
        // Restore the current page if the destination is slow. Never hold a
        // dim screen indefinitely or interfere with Next's project morph.
        safetyTimer = window.setTimeout(reveal, 580)
        dispatch(link)
      }, 165)
    }
    function onHistory() {
      clear()
      if (reduced.matches || document.hidden || !veil.animate || window.location.pathname === committedPath.current) return
      // Back/Forward keeps native scroll restoration and is never delayed.
      veilMotion = veil.animate([{ opacity: .36 }, { opacity: 0 }], { duration: 230, easing: "ease-out" })
      veilMotion.id = "portfolio-history-reveal"
    }
    function onPreference() {
      const link = pendingLink
      clear()
      if (link) dispatch(link)
    }

    document.addEventListener("click", onLink, true)
    window.addEventListener("popstate", onHistory, true)
    window.addEventListener("pageshow", clear)
    reduced.addEventListener("change", onPreference)
    return () => {
      clear()
      finishRouteMotion.current = null
      veil.remove()
      document.removeEventListener("click", onLink, true)
      window.removeEventListener("popstate", onHistory, true)
      window.removeEventListener("pageshow", clear)
      reduced.removeEventListener("change", onPreference)
    }
  }, [])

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
