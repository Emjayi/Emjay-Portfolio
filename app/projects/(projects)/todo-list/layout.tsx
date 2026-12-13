import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Todo List",
  description: "A browser task manager for organizing everyday tasks.",
  canonical: "/projects/todo-list",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
