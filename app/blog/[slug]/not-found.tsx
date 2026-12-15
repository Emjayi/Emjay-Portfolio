"use client"

import Link from "next/link"
import { useLocale } from "@/app/components/locale-provider"
import { localPath } from "@/lib/locale"

export default function NotFound() {
  const locale = useLocale()
  const fa = locale === "fa"
  return (
    <main className="mx-auto max-w-2xl px-5 py-20 text-zinc-100">
      <h1 data-page-title className="text-4xl font-bold">{fa ? "نوشته پیدا نشد" : "Article not found"}</h1>
      <p className="mt-4 leading-relaxed text-zinc-300">
        {fa ? "شاید نشانی نوشته تغییر کرده باشد. برای دیدن نوشته‌های دیگر به وبلاگ برگردید." : "It may have moved. Return to the blog to browse the available articles."}
      </p>
      <Link href={localPath("/blog", locale)} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-4 text-sm text-violet-300 hover:border-violet-300">
        {fa ? "بازگشت به وبلاگ" : "Back to blog"}
      </Link>
    </main>
  )
}
