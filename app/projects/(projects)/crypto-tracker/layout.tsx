import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Crypto Price Tracker",
  description: "A browser dashboard for browsing cryptocurrency prices and market changes.",
  canonical: "/projects/crypto-tracker",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
