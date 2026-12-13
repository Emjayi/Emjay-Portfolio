import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "ردیاب قیمت رمزارز" : "Crypto Price Tracker",
  description: locale === "fa" ? "داشبورد مرور قیمت و تغییرات بازار رمزارزها در مرورگر." : "A browser dashboard for browsing cryptocurrency prices and market changes.",
  canonical: "/projects/crypto-tracker",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
