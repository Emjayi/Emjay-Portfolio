import Link from "next/link"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { localPath, type Locale } from "@/lib/locale"
import { siteOrigin } from "@/lib/site"

const endpoint = "/api/v1/toolbox"
const copy = {
  en: {
    title: "Toolbox API",
    description: "Prepare AI context, clean transcripts, format JSON, and redact common contact details with a free JSON API.",
    eyebrow: "Developer reference / v1",
    tools: "Open browser tools",
    catalog: "View JSON tool catalog",
    requests: "Requests and responses",
    find: "GET lists the supported tools. POST runs one tool. Send a JSON body with tool and input; secondary and mode are optional strings. No API key is required. Requests are limited to 64 KiB (UTF-8, including the JSON wrapper).",
    output: "A successful request returns tool, output, and stats. Stats include characters and lines, and may include replacements. Errors return an error message: 400 (bad request), 413 (too large), 415 (unsupported content type), or 422 (input cannot be processed).",
    operations: "Supported operations",
    examples: "Example request",
    privacy: "Browser tools vs. API",
    caution: "Browser tools work on the supplied text locally. An API call sends the text to the server instead; do not send confidential or sensitive material. Automatic redaction is not guaranteed anonymization. Review results before sharing.",
    rows: [
      ["context-pack", "Combine instructions and optional reference text (secondary) into a prompt-ready Markdown document."],
      ["transcript-cleaner", "Strip SRT or VTT timing from captions, or clean plain text. Adjacent exact duplicate captions are removed."],
      ["json-formatter", "Use mode: format (default), minify, or csv."],
      ["redact-text", "Replace email addresses and common Iranian mobile or international phone numbers. Other identifiers can remain."],
    ],
  },
  fa: {
    title: "رابط برنامه‌نویسی جعبه‌ابزار",
    description: "آماده‌سازی متن زمینه برای هوش مصنوعی، پاک‌سازی زیرنویس، قالب‌بندی JSON و پوشاندن اطلاعات تماس رایج با یک رابط رایگان.",
    eyebrow: "راهنمای توسعه‌دهندگان / نسخهٔ ۱",
    tools: "باز کردن ابزارهای مرورگر",
    catalog: "فهرست ابزارها به‌صورت JSON",
    requests: "درخواست و پاسخ",
    find: "درخواست GET ابزارها را فهرست می‌کند و POST یکی را اجرا می‌کند. بدنهٔ JSON باید tool و input داشته باشد؛ secondary و mode رشته‌های اختیاری‌اند. کلید لازم نیست. سقف کل بدنه، همراه با ساختار JSON، برابر ۶۴ کیبی‌بایت با کدگذاری UTF-8 است.",
    output: "پاسخ موفق شامل tool، output و stats است. آمار شامل تعداد نویسه و خط است و ممکن است تعداد جایگزینی‌ها را هم داشته باشد. پیام خطا در error می‌آید: ۴۰۰ (درخواست نامعتبر)، ۴۱۳ (حجم بیش از حد)، ۴۱۵ (نوع محتوای پشتیبانی‌نشده) یا ۴۲۲ (ورودی قابل پردازش نیست).",
    operations: "عملیات پشتیبانی‌شده",
    examples: "نمونهٔ درخواست",
    privacy: "تفاوت ابزار مرورگر و API",
    caution: "ابزارهای مرورگر متن واردشده را روی دستگاه پردازش می‌کنند. درخواست API متن را به سرور می‌فرستد؛ اطلاعات حساس یا محرمانه ارسال نکنید. پوشاندن خودکار اطلاعات، ناشناس‌سازی قطعی نیست. پیش از اشتراک‌گذاری خروجی را بازبینی کنید.",
    rows: [
      ["context-pack", "ترکیب دستورها و متن مرجع اختیاری (secondary) در یک سند Markdown آماده برای پرامپت."],
      ["transcript-cleaner", "حذف زمان‌بندی از زیرنویس SRT یا VTT و پاک‌سازی متن ساده. عبارت‌های کاملاً یکسان و پشت‌سرهم حذف می‌شوند."],
      ["json-formatter", "گزینه‌های mode: قالب‌بندی (format، پیش‌فرض)، فشرده (minify)، یا جدول CSV (csv)."],
      ["redact-text", "پوشاندن نشانی ایمیل و شماره‌های رایج موبایل ایران یا تلفن بین‌المللی. شناسه‌های دیگر ممکن است باقی بمانند."],
    ],
  },
}

export function developerMetadata(locale: Locale) {
  const t = copy[locale]
  return seo({ title: t.title, description: t.description, locale, canonical: "/developers" })
}

export function DeveloperReference({ locale }: { locale: Locale }) {
  const t = copy[locale]
  const example = [
    "curl " + siteOrigin + endpoint + " \\\n",
    "  -H 'Content-Type: application/json' \\\n",
    "  --data '{\"tool\":\"transcript-cleaner\",\"input\":\"1\\n00:00:00,000 --> 00:00:01,000\\nWelcome.\"}'",
  ].join("")
  return (
    <PortfolioPage section="tools" locale={locale}>
      <main className="mx-auto max-w-5xl space-y-10 py-16 text-zinc-100">
        <header className="space-y-5">
          <p className="text-sm font-medium text-amber-300">{t.eyebrow}</p>
          <h1 data-page-title className="text-4xl font-semibold sm:text-6xl">{t.title}</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">{t.description}</p>
          <div className="flex flex-wrap gap-3">
            <Link className="rounded-full border border-zinc-600 px-4 py-2.5" href={localPath("/tools", locale)}>{t.tools}</Link>
            <a className="rounded-full border border-zinc-600 px-4 py-2.5" href={endpoint}>{t.catalog}</a>
          </div>
        </header>
        <section aria-labelledby="requests" className="space-y-4 rounded-3xl border border-white/15 bg-zinc-950 p-5 sm:p-8">
          <h2 id="requests" className="text-2xl font-semibold">{t.requests}</h2>
          <p className="leading-relaxed text-zinc-300">{t.find}</p>
          <p className="leading-relaxed text-zinc-300">{t.output}</p>
          <h3 className="text-lg font-semibold">{t.examples}</h3>
          <pre tabIndex={0} aria-label={t.examples} dir="ltr" className="overflow-x-auto rounded-xl bg-black p-4 text-left text-sm leading-relaxed text-amber-100"><code>{example}</code></pre>
        </section>
        <section aria-labelledby="operations" className="space-y-4">
          <h2 id="operations" className="text-2xl font-semibold">{t.operations}</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {t.rows.map(([key, description]) => (
              <div className="space-y-2 rounded-2xl border border-white/15 bg-zinc-950 p-5" key={key}>
                <dt><Link href={localPath("/tools/" + key, locale)} className="hover:underline"><bdi><code className="text-amber-200">{key}</code></bdi></Link></dt>
                <dd className="leading-relaxed text-zinc-300">{description}</dd>
              </div>
            ))}
          </dl>
        </section>
        <aside aria-labelledby="privacy" className="space-y-3 rounded-2xl border border-white/15 bg-zinc-950 p-5">
          <h2 id="privacy" className="text-xl font-semibold">{t.privacy}</h2>
          <p className="leading-relaxed text-zinc-300">{t.caution}</p>
        </aside>
      </main>
    </PortfolioPage>
  )
}

