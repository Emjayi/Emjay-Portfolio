import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getAllPosts } from "@/lib/blog-utils"
import { localPath, type Locale } from "@/lib/locale"

export default function BlogSidebar({ currentSlug, locale }: { currentSlug: string; locale: Locale }) {
  const fa = locale === "fa"
  const posts = getAllPosts(locale).filter((post) => post.slug !== currentSlug)
  return (
    <aside className="min-w-0 self-start rounded-3xl border border-zinc-800 bg-zinc-900 p-5 lg:sticky lg:top-8" aria-labelledby="related-posts">
      <h2 id="related-posts" className="mb-3 text-lg font-semibold">{fa ? "نوشته‌های دیگر" : "Other articles"}</h2>
      <div className="divide-y divide-zinc-800">
        {posts.map((post) => (
          <Link href={localPath("/blog/" + post.slug, locale)} key={post.slug} prefetch={false} className="group block py-4 text-sm hover:text-violet-300">
            <span className="flex items-start justify-between gap-2 font-semibold leading-relaxed">
              {post.title}<ArrowUpRight size={15} aria-hidden="true" className="mt-1 shrink-0 text-zinc-500 group-hover:text-violet-300" />
            </span>
            <span className="mt-1 block leading-relaxed text-zinc-400">{post.description}</span>
          </Link>
        ))}
      </div>
    </aside>
  )
}
