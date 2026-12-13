import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "پخش‌کنندهٔ موسیقی" : "Music Player",
  description: locale === "fa" ? "پخش‌کنندهٔ آزمایشی موسیقی تحت وب، با رابطی الهام‌گرفته از سخت‌افزار صوتی." : "An experimental browser music player with a custom interface.",
  canonical: "/projects/music-player",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
