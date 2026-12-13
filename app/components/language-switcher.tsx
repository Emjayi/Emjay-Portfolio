"use client"
import { usePathname } from "next/navigation"
import { Globe } from "lucide-react"
import { useLocale } from "./locale-provider"
import type { Locale } from "@/lib/locale"
import type { MouseEvent } from "react"

function linkFor(locale: Locale, path: string) {
  return `/language/${locale}?next=${encodeURIComponent(path)}`
}

export function LanguageSwitcher({ className }: { className?: string } = {}) {
  const locale = useLocale()
  const next = locale === "fa" ? "en" : "fa"
  const label = next === "fa" ? "فارسی" : "English"
  const pathname = usePathname()
  function change(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    const location = window.location
    event.preventDefault()
    location.assign(linkFor(next, location.pathname + location.search + location.hash))
  }
  return <a className={["portfolio-language-switch", className].filter(Boolean).join(" ")}
    href={linkFor(next, pathname || "/")} onClick={change}
    aria-label={next === "fa" ? "Switch to Persian" : "تغییر زبان به انگلیسی"}>
    <Globe size={16} aria-hidden="true" />
    <span lang={next} dir={next === "fa" ? "rtl" : "ltr"}>{label}</span>
  </a>
}
