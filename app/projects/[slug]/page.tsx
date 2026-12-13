import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, ArrowDown, ArrowRight, Github } from "lucide-react"
import { workProjects } from "@/lib/solo-projects"
import { caseStudies } from "@/lib/case-studies"
import { caseStudiesFa, projectName, projectCategory } from "@/lib/case-studies-fa"
import { localizedShot } from "@/lib/project-gallery-fa"
import { projectGalleries } from "@/lib/project-gallery"
import { siteOrigin } from "@/lib/site"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { LanguageSwitcher } from "@/app/components/language-switcher"
import { CaseStudyGallery } from "./project-gallery"
import { CaseStudyHeroMotion } from "./project-motion"
import { projectDateLabel } from "./project-date"
import type { CSSProperties } from "react"
import styles from "./project.module.css"

type Props = { params: { slug: string } }
export function generateStaticParams() { return workProjects.map(({ slug }) => ({ slug })) }

export function generateMetadata({ params }: Props): Metadata {
  const project = workProjects.find(p => p.slug === params.slug)
  if (!project) return {}
  const locale = getLocale()
  const fa = locale === "fa"
  const title = projectName(project.slug, project.title, fa)
  return seo({
    locale, title: fa ? `مطالعهٔ موردی ${title}` : title + " Case Study",
    description: (fa ? caseStudiesFa : caseStudies)[project.slug]?.summary || project.description,
    canonical: "/projects/" + project.slug,
    ogImage: project.slug === "sol-studio" ? undefined : project.cover,
  })
}

export default function ProjectPage({ params }: Props) {
  const index = workProjects.findIndex(project => project.slug === params.slug)
  if (index < 0) notFound()
  const locale = getLocale()
  const fa = locale === "fa"
  const t = (en: string, persian: string) => fa ? persian : en
  const path = (value: string) => localPath(value, locale)
  const digits = new Intl.NumberFormat(fa ? "fa-IR" : "en", { minimumIntegerDigits: 2 })
  const project = workProjects[index]
  const study = (fa ? caseStudiesFa : caseStudies)[project.slug]
  const recordedDate = projectDateLabel(project.date, locale)
  const title = projectName(project.slug, project.title, fa)
  const category = projectCategory(project.category, fa)
  const isPrivate = project.slug === "sol-studio"
  const shots = isPrivate ? [] : (projectGalleries[project.slug] ?? []).map(shot => localizedShot(shot, fa))
  const next = workProjects[(index + 1) % workProjects.length]
  const summary = study?.summary ?? project.description
  const isCollaboration = caseStudies[project.slug]?.status === "Collaboration"
  const url = siteOrigin + path("/projects/" + project.slug)
  const sections = [
    { id: "overview", name: t("Overview", "معرفی") },
    ...(study?.highlights.length ? [{ id: "decisions", name: t("Design decisions", "تصمیم‌های طراحی") }] : []),
    ...(shots.length ? [{ id: "gallery-title", name: t("Gallery", "گالری") }] : []),
    { id: "technology", name: t("Technology", "فناوری") },
  ]
  const schema = [
    {
      "@context": "https://schema.org", "@type": "CreativeWork", name: title, description: summary, url, inLanguage: locale,
      [isCollaboration ? "contributor" : "creator"]: { "@type": "Person", name: fa && project.author === "Emjay Sepahi" ? "محمدجواد سپاهی" : project.author, url: siteOrigin },
      ...(isPrivate ? {} : { image: new URL(shots[0]?.src ?? project.cover, siteOrigin).href }), genre: category,
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: t("Home", "خانه"), item: siteOrigin + path("/") },
      { "@type": "ListItem", position: 2, name: t("Projects", "پروژه‌ها"), item: siteOrigin + path("/projects") },
      { "@type": "ListItem", position: 3, name: title, item: url },
    ] },
  ]
  return (
    <main className={`${styles.page} ${styles.casePage}`} style={{ "--case-color": "color" in project ? project.color : "#442354" } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.container}>
        <nav className={styles.nav} aria-label={t("Portfolio", "نمونه‌کارها")}>
          <Link href={path("/projects")} prefetch={false}>{fa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}{t("All projects", "همهٔ پروژه‌ها")}</Link>
          <div><Link href={path("/tools")} prefetch={false}>{t("Tools", "ابزارها")}</Link><LanguageSwitcher /></div>
        </nav>
        <header className={styles.caseHeader}>
          <div className={styles.headerInner}>
            <p className={styles.kicker}>{t("CASE STUDY", "مطالعهٔ موردی")} <span /> {digits.format(index + 1)}</p>
            <h1>{title}</h1>
            <p className={styles.lede}>{summary}</p>
            <div className={styles.actions}>
              {!isPrivate && project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">{t("Visit website", "دیدن وب‌سایت")} <ArrowUpRight size={16} /></a>}
              {!isPrivate && project.git_link && <a href={project.git_link} target="_blank" rel="noopener noreferrer"><Github size={16} /> {t("Source code", "کد منبع")}</a>}
              <a href="#overview">{t("Explore the case study", "دیدن جزئیات پروژه")} <ArrowDown size={15} /></a>
            </div>
          </div>
        </header>
        {!isPrivate && <figure className={styles.hero} style={{ viewTransitionName: `project-${project.slug}` } as CSSProperties} data-project-media={project.slug}>
          <CaseStudyHeroMotion><Image src={shots[0]?.src ?? project.cover} alt={shots[0]?.alt ?? title} width={shots[0]?.width ?? 1440} height={shots[0]?.height ?? 900} sizes="(max-width: 700px) 94vw, (max-width: 1300px) 95vw, 1200px" priority /></CaseStudyHeroMotion>
          <figcaption>{shots[0]?.caption ?? (project.slug === "guard-home" ? t("Archived storefront capture", "تصویر آرشیوی فروشگاه") : t("Project preview", "پیش‌نمایش پروژه"))}</figcaption>
        </figure>}
        <dl className={styles.facts}>
          <div><dt>{isCollaboration ? t("Portfolio contributor", "همکار") : t("Credit", "سازنده")}</dt><dd>{fa && project.author === "Emjay Sepahi" ? "محمدجواد سپاهی" : project.author}</dd></div>
          <div><dt>{t("Category", "دسته‌بندی")}</dt><dd>{category}</dd></div>
          <div><dt>{t("Project type", "نوع پروژه")}</dt><dd>{study?.status ?? t("Web project", "پروژهٔ وب")}</dd></div>
          {recordedDate && <div><dt>{t("Portfolio date", "تاریخ ثبت")}</dt><dd><time dateTime={project.date}>{recordedDate}</time></dd></div>}
        </dl>
        <div className={styles.caseLayout}>
          <aside className={styles.caseAside}>
            <nav className={styles.caseRail} aria-label={t("In this case study", "بخش‌های مطالعهٔ موردی")}>
              {sections.map((entry, order) => <a href={"#" + entry.id} key={entry.id}><span>{digits.format(order + 1)}</span>{entry.name}</a>)}
            </nav>
          </aside>
          <div className={styles.caseBody}>
            <section className={styles.overview} id="overview">
              <p className={styles.kicker}>{t("01 / OVERVIEW", "۰۱ / معرفی")}</p>
              <div className={styles.editorial}>
                <div><h2>{t("The challenge", "مسئله")}</h2><p>{study?.challenge ?? summary}</p></div>
                <div><h2>{t("The approach", "روش کار")}</h2><p>{study?.approach ?? project.body}</p></div>
              </div>
            </section>
            {study && study.highlights.length > 0 && <section className={styles.section} id="decisions">
              <p className={styles.kicker}>{t("02 / DESIGN DECISIONS", "۰۲ / تصمیم‌های طراحی")}</p>
              <h2>{isCollaboration ? t("Project highlights", "نکته‌های پروژه") : t("What I built", "آنچه ساختم")}</h2>
              <div className={styles.features}>{study.highlights.map(([name, detail], i) => <article key={name}><span>{digits.format(i + 1)}</span><h3>{name}</h3><p>{detail}</p></article>)}</div>
            </section>}
            {shots.length > 0 && <section className={styles.section} aria-labelledby="gallery-title">
              <p className={styles.kicker}>{t("03 / SCREEN DETAILS", "۰۳ / جزئیات رابط")}</p>
              <h2 id="gallery-title">{t("Inside the project", "از نزدیک")}</h2>
              <CaseStudyGallery shots={shots} fa={fa} />
            </section>}
            <section className={styles.section} id="technology">
              <h2>{t("Technology & focus", "فناوری و حوزهٔ کار")}</h2>
              <ul className={styles.stack}>{(study?.stack ?? project.tags.split(",").map(tag => tag.trim())).map(tag => <li key={tag}><bdi>{tag}</bdi></li>)}</ul>
            </section>
          </div>
        </div>
        <Link href={path(`/projects/${next.slug}`)} className={styles.next} prefetch={false}><span>{t("Next case study", "مطالعهٔ موردی بعدی")}<strong>{projectName(next.slug, next.title, fa)}</strong></span><ArrowUpRight size={30} /></Link>
      </div>
    </main>
  )
}
