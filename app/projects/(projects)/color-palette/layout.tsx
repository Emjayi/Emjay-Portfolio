import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "سازندهٔ پالت رنگ" : "Color Palette Generator",
  description: locale === "fa" ? "ترکیب‌های رنگی را در یک ابزار تعاملی تحت وب امتحان کنید." : "Explore color combinations in an interactive browser palette experiment.",
  canonical: "/projects/color-palette",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
