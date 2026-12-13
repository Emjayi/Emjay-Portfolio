import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "پیگیری عادت‌ها" : "Habit Tracker",
  description: locale === "fa" ? "ابزار سادهٔ تحت وب برای مرتب کردن و دنبال کردن عادت‌های روزانه." : "A small browser app for organizing and following everyday habits.",
  canonical: "/projects/habit-tracker",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
