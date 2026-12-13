import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Music Player",
  description: "An experimental browser music player with a custom interface.",
  canonical: "/projects/music-player",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
