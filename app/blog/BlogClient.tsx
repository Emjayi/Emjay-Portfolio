"use client"

import { useState, type ReactNode } from "react"
import styles from "./blog.module.css"
import type { Locale } from "@/lib/locale"

const numerals = { fa: new Intl.NumberFormat("fa-IR"), en: new Intl.NumberFormat("en-US") }

export function BlogClient({ cards, categories, locale }: {
  cards: { slug: string; category: string; element: ReactNode }[]
  categories: string[]
  locale: Locale
}) {
  const fa = locale === "fa"
  const [selected, setSelected] = useState<string[]>([])
  const filtered = selected.length ? cards.filter((card) => selected.includes(card.category)) : cards

  return (
    <section className="pb-20 pt-8" aria-label={fa ? "همه نوشته‌ها" : "All articles"}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label={fa ? "فیلتر دسته‌بندی" : "Filter by category"}>
          <button type="button" className={styles.chip} aria-pressed={!selected.length} onClick={() => setSelected([])}>
            {fa ? "همه" : "All"}
          </button>
          {categories.map((category) => (
            <button type="button" key={category} className={styles.chip} aria-pressed={selected.includes(category)}
              onClick={() => setSelected((current) => current.includes(category) ? current.filter((value) => value !== category) : [...current, category])}>
              {category}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-sm text-zinc-400">{numerals[locale].format(filtered.length)} {fa ? "نوشته" : filtered.length === 1 ? "article" : "articles"}</p>
      </div>
      {filtered.length ? <div className={styles.gallery}>
        {filtered.map((card) => <article key={card.slug} className={styles.panel}>{card.element}</article>)}
      </div> : <p className="rounded-3xl border border-zinc-800 p-8 text-zinc-300">{fa ? "نوشته‌ای در این دسته پیدا نشد." : "No articles match these categories."}</p>}
    </section>
  )
}
