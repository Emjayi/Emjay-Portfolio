import type { ReactNode } from "react"
import { generateMetadata } from "@/lib/seo-utils"

export const metadata = generateMetadata({
  title: "Color Palette Generator",
  description: "Explore color combinations in an interactive browser palette experiment.",
  canonical: "/projects/color-palette",
})

export default function Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>
}
