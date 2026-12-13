import { tools } from "@/content/data"
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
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
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothScroll = useSpring(scrollYProgress, { stiffness: 300, damping: 200 })
  const x = useTransform(smoothScroll, [0, 1], [-600, 100])
  const x2 = useTransform(smoothScroll, [0, 1], [900, -300])
  const x3 = useTransform(smoothScroll, [0, 1], [-1200, 0])
  const x4 = useTransform(smoothScroll, [0, 1], [300, -400])
  const rows = [
    { list: items.slice(0, 5), x },
    { list: items.slice(5, 10), x: x2 },
    { list: items.slice(10, 15), x: x3 },
    { list: items.slice(15), x: x4 },
  ]
  return (
    <section aria-labelledby="home-tools-title" className="flex flex-col md:-my-10 mt-20 w-full gap-6 justify-center items-center">
      <h2 id="home-tools-title" className="text-3xl">{fa ? "ابزارهای تحت وب" : "Browser tools"}</h2>
      <div className="hidden md:flex flex-col w-full gap-4 justify-center items-center">
        {rows.map(row => (
          <motion.div key={row.list[0].href} style={reducedMotion ? {} : { x: row.x }} className="flex gap-2">
            {row.list.map(t => (
              <Button key={t.href} asChild variant="outline" className="px-8">
                <Link href={localPath(`/${t.href}`, locale)}>{fa ? toolLabels[t.href] ?? t.name : t.name}</Link>
              </Button>
            ))}
          </motion.div>
        ))}
      </div>
      <Button asChild variant="outline" className="rounded-full">
        <Link href={localPath("/tools", locale)}>{fa ? "همهٔ ابزارها" : "Browse all tools"}</Link>
      </Button>
    </section>
  )
}
