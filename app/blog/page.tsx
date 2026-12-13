import { generateMetadata as seo } from "@/lib/seo-utils"
import { getAllPosts } from "@/lib/blog-utils"
import { getLocale } from "@/lib/locale-server"
import BlogHeader from "@/app/components/blog/BlogHeader"
import { BlogClient } from "./BlogClient"

export function generateMetadata() {
  const locale = getLocale()
  return seo({
    locale,
    title: locale === "fa" ? "وبلاگ" : "Blog",
    description: locale === "fa" ? "یادداشت‌های محمدجواد سپاهی درباره طراحی رابط، مهندسی فرانت‌اند و توسعه وب." : "Notes by Emjay Sepahi on web development, front-end engineering and design.",
    canonical: "/blog",
  })
}

export default function Page() {
  const locale = getLocale()
  const posts = getAllPosts(locale).map(({ content, ...summary }) => summary)
  const categories = [...new Set(posts.map((post) => post.category))]
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <BlogHeader locale={locale} />
      <BlogClient posts={posts} categories={categories} locale={locale} />
    </div>
  )
}
