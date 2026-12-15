import Link from "next/link"
import { ArrowUpRight, Download } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { ResourceArchive, ResourceCard } from "@/app/components/resource-library"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { featuredSkill, installPrompt, skillArt, skillPath, skillDownload } from "./featured"
import blog from "@/app/blog/blog.module.css"
import library from "@/app/components/resource-library/library.module.css"
import CopyPrompt from "./copy"

const description = "Reusable instructions for skill-aware AI assistants. Start with Context Handoff, a workflow for resuming unfinished work without rereading the entire chat."

export function generateMetadata() {
  const locale=getLocale()
  return seo({locale,canonical:"/skills",title:"Agent Skills for AI Workflows",description})
}

export default function SkillsPage() {
  const locale = getLocale()
  return <PortfolioPage locale={locale} section="skills">
    <ResourceArchive language="en" title="Skills"
      description="Reusable workflows for the part of AI-assisted work you do more than once."
      actions={<>
        <Link href={localPath("/tools",locale)}>Browse tools<ArrowUpRight size={16} aria-hidden/></Link>
        <a href={skillDownload}><Download size={16} aria-hidden/>Download SKILL.md</a>
      </>}>
      <div className={`${blog.gallery} ${library.gallery}`}>
        <ResourceCard href={localPath(skillPath,locale)} art={skillArt} title={featuredSkill.title}
          summary={featuredSkill.desc} badge="Workflow · SKILL.md"
          label="View skill" action={<CopyPrompt value={installPrompt} fa={false}/>}/>
      </div>
    </ResourceArchive>
  </PortfolioPage>
}
