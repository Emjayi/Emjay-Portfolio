import Link from "next/link"
import { ArrowUpRight, Code2 } from "lucide-react"
import { ResourceArchive } from "@/app/components/resource-library"
import { getLocale } from "@/lib/locale-server"
import { generateMetadata as createMetadata } from "@/lib/seo-utils"
import { localPath } from "@/lib/locale"
import { StudioCatalog } from "./_components/studio-catalog"
const description = { en:"Free, private browser tools to build AI context packs, clean SRT and VTT, mask contact details, compare prompts, and validate or export JSON.", fa:"ابزارهای رایگان و محلی برای ساخت بستهٔ زمینهٔ هوش مصنوعی، پاک‌سازی زیرنویس، پوشاندن اطلاعات تماس، مقایسهٔ پرامپت و بررسی JSON." }
export function generateMetadata() {
  const locale=getLocale()
  return createMetadata({locale,title:locale==="fa"?"ابزارهای کاربردی هوش مصنوعی":"Free Browser Tools for AI Workflows",description:description[locale],canonical:"/tools"})
}
export default function Page() {
  const locale=getLocale(),fa=locale==="fa",t=(en:string,faText:string)=>fa?faText:en
  return <ResourceArchive
    title={t("Tools","ابزارها")}
    description={t("Free tools to prepare AI context, check model outputs, and work with text and media in your browser.","ابزارهای رایگان برای آماده‌سازی زمینهٔ هوش مصنوعی، بررسی خروجی مدل و کار با متن و تصویر در مرورگر.")}
    actions={<>
      <Link href={localPath("/developers",locale)}><Code2 size={15} aria-hidden />{t("API reference","راهنمای API")}<ArrowUpRight size={14} aria-hidden /></Link>
      <Link href={localPath("/skills",locale)}>{t("Agent Skills","مهارت‌های ایجنت")}<ArrowUpRight size={14} aria-hidden /></Link>
    </>}>
      <StudioCatalog locale={locale}/>
  </ResourceArchive>
}
