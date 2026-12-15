import type { Metadata } from "next"
import Link from "next/link"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { localPath } from "@/lib/locale"
import { getLocale } from "@/lib/locale-server"
import styles from "../inbox/inbox.module.css"

export const dynamic = "force-dynamic"
export const metadata: Metadata = { title:"Contact confirmation", robots: {index:false,follow:false} }

export default function ContactReceipt({searchParams}: {searchParams:{status?:string}}) {
  const locale = getLocale()
  const fa = locale === "fa"
  const ok = searchParams.status === "ok"
  return <PortfolioPage section="inbox" locale={locale}>
    <main className={styles.inbox}>
      <h1 data-page-title>{ok ? (fa ? "پیام ثبت شد" : "Message received") : (fa ? "پیام ثبت نشد" : "Message not sent")}</h1>
      {!ok && <p>{fa ? "لطفاً دوباره تلاش کنید." : "Please return to the form and try again."}</p>}
      <Link href={localPath("/",locale)+"#contacts"}>{fa ? "بازگشت به صفحهٔ تماس" : "Back to contact"}</Link>
    </main>
  </PortfolioPage>
}
