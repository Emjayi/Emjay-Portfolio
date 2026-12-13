import Link from "next/link"
import { LanguageSwitcher } from "@/app/components/language-switcher"
import { localPath, type Locale } from "@/lib/locale"
import { ArrowLeft } from "lucide-react"

export default function BlogHeader({ locale, backToBlog = false }: { locale: Locale; backToBlog?: boolean }) {
  const fa = locale === "fa"
  return (
    <header className="border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href={localPath(backToBlog ? "/blog" : "/", locale)} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-zinc-200 hover:text-violet-300">
          <ArrowLeft size={17} className={fa ? "rotate-180" : ""} aria-hidden="true" />
          {backToBlog ? (fa ? "بازگشت به وبلاگ" : "Back to blog") : (fa ? "نمونه‌کارهای محمدجواد سپاهی" : "Emjay Sepahi’s portfolio")}
        </Link>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
