import Link from "next/link"
import { ArrowUpRight, Blocks, Code2, LockKeyhole } from "lucide-react"
import { getLocale } from "@/lib/locale-server"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { localPath } from "@/lib/locale"
import { StudioCatalog } from "./_components/studio-catalog"
import s from "./studio.module.css"
const description = { en:"Free, private browser tools to build AI context packs, clean SRT and VTT, mask contact details, compare prompts, and validate or export JSON.", fa:"ابزارهای رایگان و محلی برای ساخت بستهٔ زمینهٔ هوش مصنوعی، پاک‌سازی زیرنویس، پوشاندن اطلاعات تماس، مقایسهٔ پرامپت و بررسی JSON." }
export function generateMetadata() {
  const locale=getLocale()
  return createMetadata({locale,title:locale==="fa"?"ابزارهای کاربردی هوش مصنوعی":"Free Browser Tools for AI Workflows",description:description[locale],canonical:"/tools"})
}
export default function Page() {
  const locale=getLocale(),fa=locale==="fa",t=(en:string,faText:string)=>fa?faText:en
  return <main className={s.root}>
    <header className={`${s.intro} ${s.shelf}`}><p className={s.eyebrow}><Blocks size={17} aria-hidden />{t("Emjayi Workbench","میز کار امجِی")}</p>
      <h1>{t("The toolbox for AI work","جعبه‌ابزار کار با هوش مصنوعی")}</h1>
      <p className={s.lede}>{t("Prepare what goes into AI. Check what comes back. Small tools for the work in between.","ورودی هوش مصنوعی را آماده کنید و خروجی‌اش را بررسی کنید. ابزارهای کوچک برای کارهایی که بین این دو می‌مانند.")}</p>
      <div className={s.badges}>
        <span><LockKeyhole size={14} aria-hidden />{t("Runs on your device","پردازش روی دستگاه شما")}</span>
        <Link href={localPath("/developers",locale)}><Code2 size={15} aria-hidden />{t("API reference","راهنمای API")}<ArrowUpRight size={14} aria-hidden /></Link>
        <Link href={localPath("/skills",locale)}>{t("Agent Skills","مهارت‌های ایجنت")}<ArrowUpRight size={14} aria-hidden /></Link>
      </div>
    </header>
    <StudioCatalog locale={locale}/>
  </main>
}
