import Link from "next/link"
import { ArrowUpRight, Download, Github, Layers3, ListChecks, FileText } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { skills } from "./content"
import CopyPrompt from "./copy"
import s from "./skills.module.css"

export function generateMetadata() {
  const locale = getLocale()
  return seo({ locale, canonical: "/skills", title: locale === "fa" ? "مهارت‌های آماده برای ایجنت‌های هوش مصنوعی" : "Reusable Agent Skills for AI Workflows", description: locale === "fa" ? "مهارت‌های آماده و رایگان برای تحویل کار، بررسی تغییرات و نوشتن یادداشت انتشار." : "Free, reusable SKILL.md workflows for handing off work, verifying fixes, and drafting release notes in skill-aware AI assistants." })
}

const icons = [Layers3, ListChecks, FileText]

export default function SkillsPage() {
  const locale = getLocale()
  const fa = locale === "fa"
  const t = (en:string, persian:string) => fa ? persian : en
  return <PortfolioPage locale={locale} section="skills">
    <main className={s.page}>
      <header className={s.hero}>
        <p className={s.kicker}>{t("EMJAY / WORKBENCH", "ام‌جی / میز کار")}</p>
        <h1>{t("Agent Skills", "مهارت‌های ایجنت")}</h1>
        <p className={s.lede}>{t("Repeat the workflow, not the prompt. Install focused instructions for the parts of AI-assisted work you do every week.", "به‌جای نوشتن دوبارهٔ پرامپت، برای کارهای تکراری با هوش مصنوعی از دستورالعمل‌های آماده استفاده کنید.")}</p>
        <div className={s.links}>
          <a href="/skills/bundle"><Download size={16} aria-hidden />{t("Download all skills", "دانلود همهٔ مهارت‌ها")}</a>
          <a href="https://github.com/Emjayi/agent-workbench"><Github size={16} aria-hidden />{t("View on GitHub", "مشاهده در گیت‌هاب")}</a>
          <Link href={localPath("/tools", locale)}>{t("Browse tools", "مرور ابزارها")} <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </header>
      <section aria-labelledby="skill-library">
        <h2 id="skill-library">{t("Skill library", "کتابخانهٔ مهارت‌ها")}</h2>
        <div className={s.grid}>
          {skills.map((skill,i) => {
            const Icon = icons[i]
            return <article key={skill.slug}>
              <p className={s.marker}><Icon size={20} aria-hidden />{new Intl.NumberFormat(fa ? "fa-IR" : "en", {minimumIntegerDigits:2}).format(i+1)}</p>
              <h3>{fa ? skill.fa : skill.title}</h3>
              <p>{fa ? skill.descFa : skill.desc}</p>
              <pre dir="ltr" tabIndex={0}>{skill.prompt}</pre>
              <footer>
                <a href={`/skills/files/${skill.slug}`}><Download size={16} aria-hidden /> SKILL.md</a>
                <CopyPrompt value={skill.prompt} fa={fa} />
              </footer>
            </article>
          })}
        </div>
      </section>
      <section className={s.install} aria-labelledby="skill-install">
        <h2 id="skill-install">{t("Install a skill", "نصب مهارت")}</h2>
        <p>{t("For Codex, create a folder with the skill’s name inside your project’s .agents/skills directory. Download SKILL.md into that folder, then mention the skill by name in your prompt. For other skill-aware assistants, use their documented skill directory. These are plain-text instructions, not plugins or scripts.", "در Codex پوشه‌ای با نام مهارت در مسیر .agents/skills پروژه بسازید. فایل SKILL.md را داخل آن بگذارید و سپس نام مهارت را در پرامپت بنویسید. در دستیارهای دیگر از مسیر مهارت‌های همان برنامه استفاده کنید. این فایل‌ها دستورالعمل متنی‌اند، نه افزونه یا اسکریپت.")}</p>
        <pre dir="ltr" tabIndex={0}>.agents/skills/context-handoff/SKILL.md</pre>
      </section>
    </main>
  </PortfolioPage>
}
