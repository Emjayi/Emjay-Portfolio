import Home from "./home-client"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { siteDescription } from "@/lib/site"

export function generateMetadata() {
  const locale = getLocale()
  return seo({
    locale, canonical: "/", type: "profile",
    title: locale === "fa" ? "توسعه‌دهنده فول‌استک و طراح محصول" : "Full-Stack Developer & Product Designer",
    description: locale === "fa" ? "محمدجواد سپاهی، توسعه‌دهنده فول‌استک و طراح محصول. نمونه‌کارهای نرم‌افزار، فروشگاه اینترنتی و طراحی تعاملی سه‌بعدی، به‌همراه ابزارهای رایگان تحت وب." : siteDescription,
  })
}

export default function HomePage() {
  const locale = getLocale()
  return <Home {...{ locale }} />
}
