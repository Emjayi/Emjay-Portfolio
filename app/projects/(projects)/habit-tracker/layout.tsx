import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Habit Tracker",
  description: "A small browser app for organizing and following everyday habits.",
  canonical: "/projects/habit-tracker",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
