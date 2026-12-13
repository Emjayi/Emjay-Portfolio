import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "کارت‌های رتروی انیمه" : "Retro Anime Character Cards",
  description: locale === "fa" ? "مجموعه‌ای تعاملی از کارت‌های انیمه در یک رابط رترو و پیکسلی." : "Explore an interactive collection of anime character cards with a retro pixel interface.",
  canonical: "/projects/anime-character",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
