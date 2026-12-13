import type { ReactNode } from "react"
import { getLocale } from "@/lib/locale-server"
import BlogHeader from "@/app/components/blog/BlogHeader"

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-zinc-950 text-zinc-100">
    <BlogHeader locale={getLocale()} backToBlog />
    {children}
  </div>
}
