import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getAllPosts } from "@/lib/blog-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import BlogHeader from "@/app/components/blog/BlogHeader"
import { BlogClient } from "./BlogClient"
import styles from "./blog.module.css"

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
  const fa = locale === "fa"
  const posts = getAllPosts(locale)
  const categories = [...new Set(posts.map((post) => post.category))]
  const dates = new Intl.DateTimeFormat(fa ? "fa-IR" : "en-US", { dateStyle: "medium", timeZone: "UTC" })
  const cards = posts.map((post) => ({
    slug: post.slug,
    category: post.category,
    element: <Link href={localPath(`/blog/${post.slug}`, locale)} prefetch={false} className={styles.card}>
      <div className={styles.media}>
        <Image src={post.image} fill sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1280px) 50vw, 600px" alt="" />
      </div>
      <div className={styles.cardContent}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
          <span className="text-violet-300">{post.category}</span>
          <time dateTime={post.date}>{dates.format(new Date(post.date))}</time>
        </div>
        <div className="flex items-start justify-between gap-3">
          <h2 className={styles.cardTitle}>{post.title}</h2><ArrowUpRight size={17} aria-hidden="true" className="mt-1 shrink-0 text-zinc-400" />
        </div>
        <p className="mt-3 leading-relaxed text-zinc-300">{post.description}</p>
      </div>
    </Link>,
  }))
  return (
    <div className={styles.shell}>
      <BlogHeader locale={locale} />
      <main className={styles.rail}>
        <header className={styles.hero}><div>
          <p className={styles.kicker}>{fa ? "یادداشت‌ها و آموزش‌ها" : "Notes & tutorials"}</p>
          <h1 className={`${styles.title} ${styles.gradient}`}>{fa ? "وبلاگ" : "Blog"}</h1>
          <p className={styles.deck}>
            {fa ? "درباره چیزهایی که می‌سازم و یاد می‌گیرم: توسعه وب، رابط کاربری و طراحی." : "What I’m making and learning in web development, interface engineering, and design."}
          </p>
        </div></header>
        <BlogClient cards={cards} categories={categories} locale={locale} />
      </main>
    </div>
  )
}
