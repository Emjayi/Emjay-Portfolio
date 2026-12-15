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

  // Give fast links a real exit window without setting React state.
  useLayoutEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let exit: Animation | undefined
    let routeTimer = 0
    let replay: HTMLAnchorElement | undefined
    let pendingLink: HTMLAnchorElement | undefined
    function cancelExit() {
      window.clearTimeout(routeTimer)
      pendingLink = undefined
      exit?.cancel()
      exit = undefined
    }
    function onLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reduced.matches) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null
      if (!link || link === replay || link.hasAttribute("download") || (link.target && link.target !== "_self")) return
      const to = new URL(link.href)
      const from = window.location.pathname
      if (to.origin !== window.location.origin || to.pathname === from || to.pathname.startsWith("/language/")) return
      const main = document.querySelector<HTMLElement>("main")
      const footer = document.getElementById("contacts")
      const content = main && footer && main.getBoundingClientRect().bottom < innerHeight * .4 ? footer : main
      if (!content?.animate) return

      event.preventDefault()
      event.stopPropagation()
      // A second click on the same link shouldn't restart the transition.
      if (pendingLink === link) return
      cancelExit()
      pendingLink = link
      exit = content.animate(
        [{ opacity: 1 }, { opacity: .76, offset: .30 }, { opacity: .76, offset: .53 }, { opacity: 1 }],
        { duration: 320, easing: "cubic-bezier(.25,.65,.3,1)" },
      )
      exit.id = "portfolio-route-exit"
      routeTimer = window.setTimeout(() => {
        pendingLink = undefined
        if (!link.isConnected || window.location.pathname !== from) return
        // Use the original link so Next.js navigation, scrolling and project
        // cover transitions still run their usual handlers.
        replay = link
        try { link.click() } finally { replay = undefined }
      }, 112)
    }
    function onPreference() {
      const link = pendingLink
      cancelExit()
      // Complete an already requested click if reduced motion changes mid-fade.
      if (link?.isConnected) link.click()
    }
    document.addEventListener("click", onLink, true)
    window.addEventListener("popstate", cancelExit)
    window.addEventListener("pageshow", cancelExit)
    reduced.addEventListener("change", onPreference)
    return () => {
      cancelExit()
      document.removeEventListener("click", onLink, true)
      window.removeEventListener("popstate", cancelExit)
      window.removeEventListener("pageshow", cancelExit)
      reduced.removeEventListener("change", onPreference)
    }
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
