import Link from "next/link"
import { ArrowUpRight, Github } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { ResourceArchive, ResourceCard } from "@/app/components/resource-library"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { featuredSkill, installPrompt, skillArt, skillPath, skillRepo } from "./featured"
import blog from "@/app/blog/blog.module.css"
import library from "@/app/components/resource-library/library.module.css"
import CopyPrompt from "./copy"

const description={en:"Reusable instructions for skill-aware AI assistants. Start with Context Handoff, a workflow for resuming unfinished work without rereading the entire chat.",fa:"دستورالعمل‌های آماده برای دستیارهای هوش مصنوعی. با بستهٔ تحویل کار، کار نیمه‌تمام را بدون خواندن دوبارهٔ کل گفتگو ادامه دهید."}

export function generateMetadata() {
  const locale=getLocale()
  return seo({locale,canonical:"/skills",title:locale==="fa"?"مهارت‌های ایجنت هوش مصنوعی":"Agent Skills for AI Workflows",description:description[locale]})
}

export default function SkillsPage() {
  const locale=getLocale(),fa=locale==="fa",t=(en:string,faText:string)=>fa?faText:en
  return <PortfolioPage locale={locale} section="skills">
    <ResourceArchive title={t("Skills","مهارت‌ها")}
      description={t("Reusable workflows for the part of AI-assisted work you do more than once.","دستورالعمل‌های آماده برای کارهایی که با دستیار هوش مصنوعی تکرار می‌کنید.")}
      actions={<>
        <Link href={localPath("/tools",locale)}>{t("Browse tools","مرور ابزارها")}<ArrowUpRight size={16} aria-hidden/></Link>
        <a href={skillRepo}><Github size={16} aria-hidden/>{t("GitHub repository","مخزن گیت‌هاب")}</a>
      </>}>
      <div className={`${blog.gallery} ${library.gallery}`}>
        <ResourceCard href={localPath(skillPath,locale)} art={skillArt} title={fa?featuredSkill.fa:featuredSkill.title}
          summary={fa?featuredSkill.descFa:featuredSkill.desc} badge={t("Workflow · SKILL.md","گردش کار · SKILL.md")}
          label={t("View skill","دیدن مهارت")} action={<CopyPrompt value={installPrompt} fa={fa}/>}/>
      </div>
    </ResourceArchive>
  </PortfolioPage>
}
