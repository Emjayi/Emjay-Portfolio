import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Retro Anime Character Cards",
  description: "Explore an interactive collection of anime character cards with a retro pixel interface.",
  canonical: "/projects/anime-character",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
