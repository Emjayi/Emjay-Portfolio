import Link from "next/link"
import { Download, FileText } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { ResourceLead } from "@/app/components/resource-library"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { featuredSkill, installPrompt, skillArt, skillPath, skillSource, skillDownload } from "../featured"
import CopyPrompt from "../copy"
import blog from "@/app/blog/blog.module.css"
import library from "@/app/components/resource-library/library.module.css"

export function generateMetadata() {
  const locale=getLocale()
  return seo({locale,canonical:skillPath,title:featuredSkill.title,description:featuredSkill.desc})
}

export default function SkillPage() {
  const locale = getLocale()
  return <PortfolioPage locale={locale} section="skills">
    <main lang="en" dir="ltr" className={`${blog.rail} ${library.library}`}>
      <ResourceLead locale="en" backHref={localPath("/skills",locale)} backLabel="All skills"
        art={skillArt} badge="Agent skill · SKILL.md"
        title={featuredSkill.title} description={featuredSkill.desc}
        actions={<>
          <CopyPrompt value={installPrompt} fa={false}/>
          <a href={skillSource} className={library.action}><FileText size={17} aria-hidden/>View source</a>
        </>}/>
      <div className={blog.reading}>
        <article className={`${blog.panel} ${blog.articlePanel} ${library.steps}`}>
          <section>
            <h2>When to use it</h2>
            <p>Use it when a task is unfinished and you’re handing it to another agent, opening a new chat, or pausing until a blocker is resolved.</p>
          </section>
          <section>
            <h2>What the handoff keeps</h2>
            <ol>
              <li>The goal, constraints, and decisions that matter.</li>
              <li>What was verified, what was only reported, and which files or sources to check.</li>
              <li>One concrete next action and how to tell it’s done.</li>
            </ol>
          </section>
          <section className={library.steps}>
            <div><h2>Try it after installation</h2><p>Run it in the chat that contains the unfinished work.</p></div>
            <pre dir="ltr" tabIndex={0}>{featuredSkill.prompt}</pre>
            <CopyPrompt value={featuredSkill.prompt} fa={false} kind="example"/>
          </section>
        </article>
        <aside className={`${blog.panel} ${library.side}`} aria-labelledby="install-manual">
          <h2 id="install-manual">Install manually</h2>
          <p>For Codex, put SKILL.md in this project folder, then ask Codex to use the skill by name:</p>
          <code dir="ltr" className="break-all text-sm">.agents/skills/context-handoff/SKILL.md</code>
          <a href={skillDownload}><span className="inline-flex items-center gap-2"><Download size={15} aria-hidden/>Download SKILL.md</span></a>
          <Link href={localPath("/tools/context-pack",locale)}>Related tool: AI Context Pack Builder</Link>
        </aside>
      </div>
    </main>
  </PortfolioPage>
}
