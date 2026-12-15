import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getAllPosts } from "@/lib/blog-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { PortfolioPage } from "@/app/components/Main/Hero"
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
        <Image src={post.image} fill sizes="(max-width: 767px) 90vw, (max-width: 1280px) 50vw, 650px" alt="" />
      </div>
      <div className={styles.cardContent}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
          <span className="text-amber-300">{post.category}</span>
          <time dateTime={post.date}>{dates.format(new Date(post.date))}</time>
        </div>
        <div className="flex items-start justify-between gap-3">
          <h2 className={styles.cardTitle}>{post.title}</h2><ArrowUpRight size={17} aria-hidden="true" className="mt-1 shrink-0 text-zinc-400" />
        </div>
        <p className="mt-3 leading-relaxed text-zinc-300">{post.description}</p>
        <span className={styles.read}>{fa ? "خواندن مقاله" : "Read article"} <ArrowUpRight size={16} aria-hidden /></span>
      </div>
    </Link>,
  }))
  return (
    <PortfolioPage locale={locale} section="blog">
      <main className={styles.rail}>
        <header className={styles.intro}>
          <h1 data-page-title>{fa ? "وبلاگ" : "Blog"}<span>.</span></h1>
          <p>{fa ? "یادداشت‌ها و آموزش‌هایی درباره طراحی رابط و توسعه وب" : "Notes and tutorials on interface design and web development."}</p>
        </header>
        <BlogClient cards={cards} categories={categories} locale={locale} />
      </main>
    </PortfolioPage>
  )
}
