"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import type { BlogPost } from "@/lib/blog-utils"
import { localPath, type Locale } from "@/lib/locale"

type BlogSummary = Omit<BlogPost, "content">

export function BlogClient({ posts, categories, locale }: { posts: BlogSummary[]; categories: string[]; locale: Locale }) {
  const fa = locale === "fa"
  const [selected, setSelected] = useState<string[]>([])
  const filtered = selected.length ? posts.filter((post) => selected.includes(post.category)) : posts
  const numbers = new Intl.NumberFormat(fa ? "fa-IR" : "en-US")
  const dates = new Intl.DateTimeFormat(fa ? "fa-IR" : "en-US", { dateStyle: "medium", timeZone: "UTC" })
  const chip = "min-h-11 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:border-violet-300 focus-visible:outline focus-visible:outline-violet-300 aria-pressed:border-violet-400 aria-pressed:bg-violet-300/15 aria-pressed:text-violet-200"

  return (
    <main className="mx-auto max-w-7xl px-5 pb-20">
      <header className="border-b border-zinc-800 py-14 sm:py-20">
        <p className="mb-4 text-sm font-medium text-violet-300">{fa ? "یادداشت‌ها و آموزش‌ها" : "Notes & tutorials"}</p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{fa ? "وبلاگ" : "Blog"}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-300">
          {fa ? "درباره چیزهایی که می‌سازم و یاد می‌گیرم: توسعه وب، رابط کاربری و طراحی." : "What I’m making and learning in web development, interface engineering, and design."}
        </p>
      </header>
      <section className="pt-8" aria-label={fa ? "همه نوشته‌ها" : "All articles"}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label={fa ? "فیلتر دسته‌بندی" : "Filter by category"}>
            <button type="button" className={chip} aria-pressed={!selected.length} onClick={() => setSelected([])}>
              {fa ? "همه" : "All"}
            </button>
            {categories.map((category) => (
              <button type="button" key={category} className={chip} aria-pressed={selected.includes(category)}
                onClick={() => setSelected((current) => current.includes(category) ? current.filter((value) => value !== category) : [...current, category])}>
                {category}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-sm text-zinc-400">{numbers.format(filtered.length)} {fa ? "نوشته" : filtered.length === 1 ? "article" : "articles"}</p>
        </div>
        {filtered.length ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filtered.map((post) => (
              <article key={post.slug} className="overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
                <Link href={localPath(`/blog/${post.slug}`, locale)} className="group block h-full focus-visible:outline focus-visible:outline-offset-[-3px] focus-visible:outline-violet-300">
                  <div className="relative aspect-[2/1] overflow-hidden bg-zinc-800">
                    <Image src={post.image} fill sizes="(max-width: 767px) 100vw, 600px" alt="" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.025]" />
                  </div>
                  <div className="space-y-3 p-5 sm:p-7">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-400">
                      <span className="text-violet-300">{post.category}</span>
                      <time dateTime={post.date}>{dates.format(new Date(post.date))}</time>
                    </div>
                    <h2 className="text-xl font-semibold leading-relaxed">{post.title}</h2>
                    <p className="leading-relaxed text-zinc-300">{post.description}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : <p className="rounded-3xl border border-zinc-800 p-8 text-zinc-300">{fa ? "نوشته‌ای در این دسته پیدا نشد." : "No articles match these categories."}</p>}
      </section>
    </main>
  )
}
