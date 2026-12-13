import { tools } from "@/content/data"
import Link from "next/link"
import { Button } from "../ui/button"
import { localPath, type Locale } from "@/lib/locale"

const toolLabels: Record<string, string> = {
  "tools/calculator": "ماشین‌حساب",
  "tools/pass-gen": "سازندهٔ رمز عبور",
  "tools/countdown": "شمارش معکوس",
  "tools/img-compressor": "فشرده‌ساز تصویر",
  "tools/string-splitter": "جداکنندهٔ متن",
  "tools/quote-gen": "نقل‌قول تصادفی",
  "tools/cur-converter": "مبدل ارز",
  "tools/exp-tracker": "پیگیری هزینه‌ها",
  "tools/markdown-previewer": "پیش‌نمایش مارک‌داون",
  "tools/pomodoro": "زمان‌سنج پومودورو",
  "tools/color-picker": "انتخاب رنگ",
  "tools/json-formatter": "قالب‌بندی JSON",
  "tools/qr-code-gen": "سازندهٔ کد QR",
  "tools/lorem-ipsum-gen": "سازندهٔ متن نمونه",
  "tools/regex-tester": "آزمایش عبارت منظم",
  "tools/css-gradient-gen": "سازندهٔ گرادیان CSS",
  "tools/timestamp-converter": "مبدل مهر زمانی",
  "tools/url-builder": "سازندهٔ پیوند",
  "tools/text-stats": "آمار متن",
}
const items = [
  ...tools,
  { name: "Timestamp Converter", href: "tools/timestamp-converter" },
  { name: "URL Builder", href: "tools/url-builder" },
  { name: "Text Stats", href: "tools/text-stats" },
]

export default function HomeTools({ locale }: { locale: Locale }) {
  const fa = locale === "fa"
  const rows = [items.slice(0, 5), items.slice(5, 10), items.slice(10, 15), items.slice(15)]
  return (
    <section aria-labelledby="home-tools-title" className="flex flex-col md:-my-10 mt-20 w-full gap-6 justify-center items-center">
      <h2 id="home-tools-title" className="text-3xl">{fa ? "ابزارهای تحت وب" : "Browser tools"}</h2>
      <div className="hidden md:flex flex-col w-full gap-4 justify-center items-center">
        {rows.map(row => (
          <div key={row[0].href} className="flex flex-wrap justify-center gap-2">
            {row.map(t => (
              <Button key={t.href} asChild variant="outline" className="px-8">
                <Link prefetch={false} href={localPath(`/${t.href}`, locale)}>{fa ? toolLabels[t.href] ?? t.name : t.name}</Link>
              </Button>
            ))}
          </div>
        ))}
      </div>
      <Button asChild variant="outline" className="rounded-full">
        <Link href={localPath("/tools", locale)}>{fa ? "همهٔ ابزارها" : "Browse all tools"}</Link>
      </Button>
    </section>
  )
}
