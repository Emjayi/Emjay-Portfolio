import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Weather App",
  description: "A browser-based weather experience for looking up current conditions by city.",
  canonical: "/projects/weather",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
