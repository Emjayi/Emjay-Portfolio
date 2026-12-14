import { SectionLink } from "@/app/theme-provider"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, ArrowDown, ArrowRight, Github, Play } from "lucide-react"
import { workProjects } from "@/lib/solo-projects"
import { caseStudies } from "@/lib/case-studies"
import { caseDetails } from "@/lib/case-details"
import { getPostBySlug } from "@/lib/blog-utils"
import { caseStudiesFa, projectName, projectCategory } from "@/lib/case-studies-fa"
import { localizedShot } from "@/lib/project-gallery-fa"
import { projectPreview } from "@/lib/project-previews"
import { projectGalleries } from "@/lib/project-gallery"
import { siteOrigin } from "@/lib/site"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { CaseStudyGallery } from "./project-gallery"
import { ProjectPreviewPlayer } from "./project-preview"
import { CaseStudyHeroMotion } from "./project-motion"
import { projectDateLabel } from "./project-date"
import type { CSSProperties } from "react"
import styles from "./project.module.css"

const journalByProject: Record<string, string> = {
  "torghabe-bazar": "torghabe-bazar-mobile-cart-design",
  chapsense: "chapsense-qr-print-order-workflow",
  "my-portfolio": "fixing-scroll-lag-after-back-navigation",
}

type Props = { params: { slug: string } }
export function generateStaticParams() {
  return workProjects.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = workProjects.find((p) => p.slug === params.slug)
  if (!project) return {}
  const locale = getLocale()
  const fa = locale === "fa"
  const title = projectName(project.slug, project.title, fa)
  return seo({
    locale,
    title: fa ? `مطالعهٔ موردی ${title}` : title + " Case Study",
    description: (fa ? caseStudiesFa : caseStudies)[project.slug]?.summary || project.description,
    canonical: "/projects/" + project.slug,
    ogImage: project.slug === "sol-studio" ? undefined : project.cover,
  })
}

export default function ProjectPage({ params }: Props) {
  const index = workProjects.findIndex((project) => project.slug === params.slug)
  if (index < 0) notFound()
  const locale = getLocale()
  const fa = locale === "fa"
  const t = (en: string, persian: string) => (fa ? persian : en)
  const path = (value: string) => localPath(value, locale)
  const digits = new Intl.NumberFormat(fa ? "fa-IR" : "en", { minimumIntegerDigits: 2 })
  const project = workProjects[index]
  const study = (fa ? caseStudiesFa : caseStudies)[project.slug]
  const detail = caseDetails[project.slug]?.[locale]
  const relatedPost = journalByProject[project.slug] ? getPostBySlug(journalByProject[project.slug], locale) : null
  const recordedDate = projectDateLabel(project.date, locale)
  const title = projectName(project.slug, project.title, fa)
  const category = projectCategory(project.category, fa)
  const isPrivate = project.slug === "sol-studio"
  const preview = isPrivate ? undefined : projectPreview(project.slug)
  const shots = isPrivate ? [] : (projectGalleries[project.slug] ?? []).map((shot) => localizedShot(shot, fa))
  const mobile = shots.find((shot) => shot.kind === "mobile")
  const next = workProjects[(index + 1) % workProjects.length]
  const summary = study?.summary ?? project.description
  const isCollaboration = caseStudies[project.slug]?.status === "Collaboration"
  const url = siteOrigin + path("/projects/" + project.slug)
  const sections = [
    ...(preview ? [{ id: "motion-preview", name: t("Video", "ویدیو") }] : []),
    { id: "overview", name: t("Overview", "معرفی") },
    ...(study?.highlights.length ? [{ id: "decisions", name: t("Design decisions", "تصمیم‌های طراحی") }] : []),
    ...(detail ? [{ id: "implementation", name: t("Implementation", "جزئیات اجرا") }] : []),
    ...(shots.length ? [{ id: "gallery-title", name: t("Gallery", "گالری") }] : []),
    { id: "technology", name: t("Technology", "فناوری") },
  ]
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: title,
      description: summary,
      url,
      inLanguage: locale,
      [isCollaboration ? "contributor" : "creator"]: {
        "@type": "Person",
        name: fa && project.author === "Emjay Sepahi" ? "محمدجواد سپاهی" : project.author,
        url: siteOrigin,
      },
      ...(isPrivate ? {} : { image: new URL(shots[0]?.src ?? project.cover, siteOrigin).href }),
      genre: category,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      ...(relatedPost ? { subjectOf: { "@type": "BlogPosting", name: relatedPost.title, url: new URL(path("/blog/" + relatedPost.slug), siteOrigin).href } } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t("Home", "خانه"), item: siteOrigin + path("/") },
        { "@type": "ListItem", position: 2, name: t("Projects", "پروژه‌ها"), item: siteOrigin + path("/projects") },
        { "@type": "ListItem", position: 3, name: title, item: url },
      ],
    },
  ]
  return (
    <PortfolioPage locale={locale} section="projects">
      <main
        className={styles.page}
        data-project={project.slug}
        style={{ "--case-color": "color" in project ? project.color : "#442354" } as CSSProperties}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
        />
        <div className={styles.container}>
          <Link className={styles.back} href={path("/projects")} prefetch={false}>
            {fa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
            {t("All projects", "همهٔ پروژه‌ها")}
          </Link>
          <header className={styles.caseHeader}>
            <div className={styles.headerInner}>
              <p className={styles.kicker}>
                {category} <span /> {digits.format(index + 1)} / {digits.format(workProjects.length)}
              </p>
              <h1>{title}</h1>
              <p className={styles.lede}>{summary}</p>
              <div className={styles.actions}>
                {!isPrivate && project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {t("Visit website", "دیدن وب‌سایت")} <ArrowUpRight size={16} />
                  </a>
                )}
                {!isPrivate && project.git_link && (
                  <a href={project.git_link} target="_blank" rel="noopener noreferrer">
                    <Github size={16} /> {t("Source code", "کد منبع")}
                  </a>
                )}
                {preview && <SectionLink href="#motion-preview">
                  <Play size={15} aria-hidden /> {t("Watch preview", "پیش‌نمایش ویدیویی")}
                </SectionLink>}
                <SectionLink href="#overview">
                  {t("Read case study", "شرح پروژه")} <ArrowDown size={15} />
                </SectionLink>
              </div>
            </div>
            {!isPrivate && (
              <figure className={styles.hero}>
                <div
                  className={styles.monitor}
                  style={{ viewTransitionName: `project-${project.slug}` } as CSSProperties}
                  data-project-media={project.slug}
                >
                  <CaseStudyHeroMotion>
                    <Image
                      src={shots[0]?.src ?? project.cover}
                      alt={shots[0]?.alt ?? title}
                      width={shots[0]?.width ?? 1440}
                      height={shots[0]?.height ?? 900}
                      sizes="(max-width: 900px) 90vw, (max-width: 1400px) 49vw, 660px"
                      priority
                    />
                  </CaseStudyHeroMotion>
                </div>
                {mobile && (
                  <div className={styles.phone}>
                    <Image
                      src={mobile.src}
                      alt={mobile.alt}
                      width={mobile.width}
                      height={mobile.height}
                      sizes="(max-width:900px) 20vw, 140px"
                    />
                  </div>
                )}
                <figcaption className="sr-only">
                  {shots[0]?.caption ??
                    (project.slug === "guard-home"
                      ? t("Archived storefront capture", "تصویر آرشیوی فروشگاه")
                      : t("Project preview", "پیش‌نمایش پروژه"))}
                </figcaption>
              </figure>
            )}
            {isPrivate && (
              <div className={styles.sealed}>
                <span aria-hidden="true">S</span>
                {t("Private workspace", "فضای کاری خصوصی")}
              </div>
            )}
          </header>
          <nav className={styles.caseRail} aria-label={t("In this case study", "بخش‌های مطالعهٔ موردی")}>
            {sections.map((entry) => (
              <SectionLink href={"#" + entry.id} key={entry.id}>
                {entry.name}
              </SectionLink>
            ))}
          </nav>
          {preview && (
            <section className={styles.section} id="motion-preview" aria-labelledby="preview-title">
              <h2 id="preview-title">{preview.kind === "archive" ? t("Archive in motion", "آرشیو در حرکت") : preview.kind === "screenshots" ? t("Screens in motion", "صفحه‌ها در حرکت") : t("See it in motion", "پروژه در حال اجرا")}</h2>
              <ProjectPreviewPlayer key={project.slug} clip={preview} fa={fa}
                label={t(`${title} video preview`, `پیش‌نمایش ویدیویی ${title}`)} />
            </section>
          )}
          <section className={styles.overview} id="overview">
            <div>
              <h2>{t("Project overview", "معرفی پروژه")}</h2>
              <dl className={styles.facts}>
                <div>
                  <dt>{isCollaboration ? t("Portfolio contributor", "همکار") : t("Credit", "سازنده")}</dt>
                  <dd>{fa && project.author === "Emjay Sepahi" ? "محمدجواد سپاهی" : project.author}</dd>
                </div>
                <div>
                  <dt>{t("Category", "دسته‌بندی")}</dt>
                  <dd>{category}</dd>
                </div>
                <div>
                  <dt>{t("Project type", "نوع پروژه")}</dt>
                  <dd>{study?.status ?? t("Web project", "پروژهٔ وب")}</dd>
                </div>
                {recordedDate && (
                  <div>
                    <dt>{t("Portfolio date", "تاریخ ثبت")}</dt>
                    <dd>
                      <time dateTime={project.date}>{recordedDate}</time>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
            <div className={styles.editorial}>
              <div>
                <h3>{t("The challenge", "مسئله")}</h3>
                <p>{study?.challenge ?? summary}</p>
              </div>
              <div>
                <h3>{t("The approach", "روش کار")}</h3>
                <p>{study?.approach ?? project.body}</p>
              </div>
            </div>
          </section>
          {study && study.highlights.length > 0 && (
            <section className={styles.section} id="decisions">
              <h2>{isCollaboration ? t("Project highlights", "نکته‌های پروژه") : t("What I built", "آنچه ساختم")}</h2>
              <div className={styles.features}>
                {study.highlights.map(([name, detail], i) => (
                  <article key={name}>
                    <span>{digits.format(i + 1)}</span>
                    <h3>{name}</h3>
                    <p>{detail}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {detail && (
            <section className={styles.section} id="implementation" aria-labelledby="implementation-title">
              <h2 id="implementation-title">{t("How the project took shape", "پروژه چگونه شکل گرفت")}</h2>
              <div className={styles.caseDetail}>
                <div className={styles.contextBlocks}>
                  <article><h3>{t("Context", "زمینهٔ پروژه")}</h3><p>{detail.context}</p></article>
                  <article><h3>{t("Scope", "دامنهٔ کار")}</h3><p>{detail.scope}</p></article>
                </div>
                <ol className={styles.decisionList}>
                  {detail.decisions.map((decision, i) => <li key={decision.title}>
                    <span aria-hidden>{digits.format(i + 1)}</span><div><h3>{decision.title}</h3><p>{decision.body}</p></div>
                  </li>)}
                </ol>
                <aside className={styles.evidence} aria-label={t("Evidence & limits", "شواهد و محدودیت‌ها")}>
                  <h3>{t("Evidence & limits", "شواهد و محدودیت‌ها")}</h3><p>{detail.verification}</p>
                </aside>
              </div>
            </section>
          )}
          {shots.length > 0 && (
            <section className={styles.section} aria-labelledby="gallery-title">
              <h2 id="gallery-title">{t("Inside the project", "از نزدیک")}</h2>
              <CaseStudyGallery shots={shots} fa={fa} />
            </section>
          )}
          <section className={styles.section} id="technology">
            <h2>{t("Technology & focus", "فناوری و حوزهٔ کار")}</h2>
            <ul className={styles.stack}>
              {(study?.stack ?? project.tags.split(",").map((tag) => tag.trim())).map((tag) => (
                <li key={tag}>
                  <bdi>{tag}</bdi>
                </li>
              ))}
            </ul>
          </section>
          {relatedPost && (
            <aside className={styles.journalLink} aria-label={t("Related article", "مقالهٔ مرتبط")}>
              <p>{t("Related article", "مقالهٔ مرتبط")}</p>
              <Link href={path("/blog/" + relatedPost.slug)} prefetch={false}>
                <span><strong>{relatedPost.title}</strong><small>{relatedPost.description}</small></span><ArrowUpRight size={22} aria-hidden />
              </Link>
            </aside>
          )}
          <Link href={path(`/projects/${next.slug}`)} className={styles.next} prefetch={false}>
            {next.slug !== "sol-studio" && <Image src={next.cover} alt="" width={300} height={180} sizes="150px" />}
            <span>
              {t("Next case study", "مطالعهٔ موردی بعدی")}
              <strong>{projectName(next.slug, next.title, fa)}</strong>
            </span>
            <ArrowUpRight size={32} />
          </Link>
        </div>
      </main>
    </PortfolioPage>
  )
}
