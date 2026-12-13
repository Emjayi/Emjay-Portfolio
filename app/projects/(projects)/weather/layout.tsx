import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "وضعیت هوا" : "Weather App",
  description: locale === "fa" ? "آب و هوای فعلی شهرها را در مرورگر بررسی کنید." : "A browser-based weather experience for looking up current conditions by city.",
  canonical: "/projects/weather",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
