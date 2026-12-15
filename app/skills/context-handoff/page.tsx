import Link from "next/link"
import { Download, Github } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { ResourceLead } from "@/app/components/resource-library"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { featuredSkill, installPrompt, skillArt, skillPath, skillSource } from "../featured"
import CopyPrompt from "../copy"
import blog from "@/app/blog/blog.module.css"
import library from "@/app/components/resource-library/library.module.css"

export function generateMetadata() {
  const locale=getLocale()
  const fa=locale==="fa"
  return seo({locale,canonical:skillPath,title:fa?featuredSkill.fa:featuredSkill.title,description:fa?featuredSkill.descFa:featuredSkill.desc})
}

export default function SkillPage() {
  const locale=getLocale(),fa=locale==="fa",t=(en:string,faText:string)=>fa?faText:en
  return <PortfolioPage locale={locale} section="skills">
    <main className={`${blog.rail} ${library.library}`}>
      <ResourceLead locale={locale} backHref={localPath("/skills",locale)} backLabel={t("All skills","همهٔ مهارت‌ها")}
        art={skillArt} badge={t("Agent skill · SKILL.md","مهارت ایجنت · SKILL.md")}
        title={fa?featuredSkill.fa:featuredSkill.title} description={fa?featuredSkill.descFa:featuredSkill.desc}
        actions={<>
          <CopyPrompt value={installPrompt} fa={fa}/>
          <a href={skillSource} className={library.action}><Github size={17} aria-hidden/>{t("View source","دیدن منبع")}</a>
        </>}/>
      <div className={blog.reading}>
        <article className={`${blog.panel} ${blog.articlePanel} ${library.steps}`}>
          <section>
            <h2>{t("When to use it","چه زمانی استفاده کنم؟")}</h2>
            <p>{t("Use it when a task is unfinished and you’re handing it to another agent, opening a new chat, or pausing until a blocker is resolved.","وقتی کاری نیمه‌تمام مانده و می‌خواهید آن را به ایجنت دیگری بدهید، گفت‌وگوی تازه‌ای باز کنید یا تا رفع مانع کار را متوقف کنید، از این مهارت استفاده کنید.")}</p>
          </section>
          <section>
            <h2>{t("What the handoff keeps","چه چیزهایی در بسته می‌ماند؟")}</h2>
            <ol>
              <li>{t("The goal, constraints, and decisions that matter.","هدف، محدودیت‌ها و تصمیم‌های مهم.")}</li>
              <li>{t("What was verified, what was only reported, and which files or sources to check.","موارد تأییدشده، موارد صرفاً گزارش‌شده و فایل‌ها یا منابع لازم برای بررسی.")}</li>
              <li>{t("One concrete next action and how to tell it’s done.","یک قدم بعدی مشخص و معیار انجام آن.")}</li>
            </ol>
          </section>
          <section className={library.steps}>
            <div><h2>{t("Try it after installation","پس از نصب امتحان کنید")}</h2><p>{t("Run it in the chat that contains the unfinished work.","دستور را در گفت‌وگویی اجرا کنید که کار نیمه‌تمام در آن است.")}</p></div>
            <pre dir="ltr" tabIndex={0}>{featuredSkill.prompt}</pre>
            <CopyPrompt value={featuredSkill.prompt} fa={fa} kind="example"/>
          </section>
        </article>
        <aside className={`${blog.panel} ${library.side}`} aria-labelledby="install-manual">
          <h2 id="install-manual">{t("Install manually","نصب دستی")}</h2>
          <p>{t("For Codex, put SKILL.md in this project folder, then ask Codex to use the skill by name:","برای Codex فایل SKILL.md را در این پوشه از پروژه بگذارید و از Codex بخواهید مهارت را با نام آن اجرا کند:")}</p>
          <code dir="ltr" className="break-all text-sm">.agents/skills/context-handoff/SKILL.md</code>
          <a href="/skills/files/context-handoff"><span className="inline-flex items-center gap-2"><Download size={15} aria-hidden/>{t("Download SKILL.md","دانلود SKILL.md")}</span></a>
          <Link href={localPath("/tools/context-pack",locale)}>{t("Related tool: AI Context Pack Builder","ابزار مرتبط: سازندهٔ بستهٔ زمینه")}</Link>
        </aside>
      </div>
    </main>
  </PortfolioPage>
}
