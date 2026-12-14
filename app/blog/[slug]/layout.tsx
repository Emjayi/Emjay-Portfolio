import type { ReactNode } from "react"
import { getLocale } from "@/lib/locale-server"
import { PortfolioPage } from "@/app/components/Main/Hero"
import Link from "next/link"
import { localPath } from "@/lib/locale"
import { ArrowLeft } from "lucide-react"
import styles from "../blog.module.css"

export default function Layout({ children }: { children: ReactNode }) {
  const locale = getLocale()
  return <PortfolioPage locale={locale} section="blog">
    <div className={styles.rail}>
      <Link href={localPath("/blog", locale)} className={styles.back}>
        <ArrowLeft size={16} className="rtl:rotate-180" />
        {locale === "fa" ? "بازگشت به وبلاگ" : "Back to blog"}
      </Link>
    </div>
    {children}
  </PortfolioPage>
}
