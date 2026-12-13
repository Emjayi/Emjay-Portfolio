import type { ReactNode } from "react"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"

export function generateMetadata() {
  const locale = getLocale()
  return createMetadata({
    locale,
  title: locale === "fa" ? "فهرست کارها" : "Todo List",
  description: locale === "fa" ? "ابزار مدیریت کارها و برنامه‌ریزی روزانه در مرورگر." : "A browser task manager for organizing everyday tasks.",
  canonical: "/projects/todo-list",
  })
}

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
