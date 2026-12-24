import { SectionLink } from "@/app/theme-provider"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, ArrowDown, ArrowRight, Github, Compass, Frame, ScanLine, MoveUpRight } from "lucide-react"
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
import { ProjectMotionPreview, ProjectMotionPoster } from "@/app/components/project-motion-preview"
import { CaseStudyHeroMotion } from "./project-motion"
import type { CSSProperties } from "react"
import styles from "./project.module.css"
import { hasProjectStackBrand, ProjectStackMark } from "./project-stack-mark"

const journalByProject: Record<string, string> = {
  "torghabe-bazar": "torghabe-bazar-mobile-cart-design",
  chapsense: "chapsense-qr-print-order-workflow",
  "my-portfolio": "fixing-scroll-lag-after-back-navigation",
}

const storyShotByProject: Partial<Record<string, string>> = {
  "torghabe-bazar": "bottom-nav-closeup.webp",
  petros: "about-3d-desktop.webp",
  rayler: "shop-desktop.webp",
  "kerpino-mvp": "room-planner-mobile.webp",
  baroque: "project-detail-desktop.webp",
  "my-portfolio": "tools-desktop.webp",
  chapsense: "qr-guide-mobile.webp",
  "smart-cafe-menu": "item-detail-mobile.webp",
  "alirezas-portfolio": "works-desktop.webp",
  "morph-architects": "cafe-morph-project-desktop.webp",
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
    ogImage: projectGalleries[project.slug]?.[0]?.src ?? project.cover,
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
  const techLogos = (study?.stack ?? project.tags.split(",").map(tag => tag.trim())).filter(hasProjectStackBrand)
  const title = projectName(project.slug, project.title, fa)
  const category = projectCategory(project.category, fa)
  const hideExternalLinks = project.slug === "sol-studio"
  const preview = projectPreview(project.slug)
  const shots = (projectGalleries[project.slug] ?? []).map((shot) => localizedShot(shot, fa))
  const storyShotFile = storyShotByProject[project.slug]
  const storyShot = (storyShotFile && shots.find((shot) => shot.src.endsWith("/" + storyShotFile))) || shots[0]
  const mobile = project.slug === "baroque" && preview?.mobile
    ? { src: preview.mobile.poster, width: 400, height: 800, alt: t("Baroque 10 facade at blue hour", "نمای باروک ۱۰ در گرگ‌ومیش") }
    : shots.find((shot) => shot.kind === "mobile")
  const next = workProjects[(index + 1) % workProjects.length]
  const summary = study?.summary ?? project.description
  const isCollaboration = caseStudies[project.slug]?.status === "Collaboration"
  const url = siteOrigin + path("/projects/" + project.slug)
  const hasRakhtroozWalkthrough = project.slug === "rakhtrooz"
  const sections = [
    { id: "overview", name: t("Overview", "معرفی") },
    ...(hasRakhtroozWalkthrough ? [{ id: "walkthrough", name: t("Walkthrough", "پیمایش فروشگاه") }] : []),
    ...(study?.highlights.length ? [{ id: "decisions", name: t("Design decisions", "تصمیم‌های طراحی") }] : []),
    ...(detail ? [{ id: "implementation", name: t("Process", "مسیر پروژه") }] : []),
    ...(shots.length ? [{ id: "gallery-title", name: t("Gallery", "گالری") }] : []),
    ...(techLogos.length ? [{ id: "technology", name: t("Technology", "فناوری") }] : []),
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
      image: new URL(shots[0]?.src ?? project.cover, siteOrigin).href,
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
              <h1 data-page-title>{title}</h1>
              <p className={styles.lede}>{summary}</p>
              <div className={styles.actions}>
                {!hideExternalLinks && project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {t("Visit website", "دیدن وب‌سایت")} <ArrowUpRight size={16} />
                  </a>
                )}
                {!hideExternalLinks && project.git_link && (
                  <a href={project.git_link} target="_blank" rel="noopener noreferrer">
                    <Github size={16} /> {t("Source code", "کد منبع")}
                  </a>
                )}
                <SectionLink href="#overview">
                  {t("Read case study", "شرح پروژه")} <ArrowDown size={15} />
                </SectionLink>
              </div>
            </div>
            <figure className={styles.hero} data-portrait={Boolean(preview?.mobile)} id="motion-preview">
                <div
                  className={styles.monitor}
                  style={{ viewTransitionName: `project-${project.slug}` } as CSSProperties}
                  data-project-media={project.slug}
                >
                  {preview ? (
                    <div className={styles.heroShot}>
                      <ProjectMotionPoster clip={preview} alt={project.slug === "baroque" ? t("Baroque architecture preview", "پیش‌نمایش معماری باروک") : shots[0]?.alt ?? title} eager />
                      <ProjectMotionPreview clip={preview} hero fa={fa} />
                    </div>
                  ) : <CaseStudyHeroMotion>
                    <Image
                      src={shots[0]?.src ?? project.cover}
                      alt={shots[0]?.alt ?? title}
                      width={shots[0]?.width ?? 1440}
                      height={shots[0]?.height ?? 900}
                      sizes="(max-width: 900px) 90vw, (max-width: 1400px) 49vw, 660px"
                      priority
                    />
                  </CaseStudyHeroMotion>}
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
                  {preview?.description[locale] ?? shots[0]?.caption ??
                    (project.slug === "guard-home"
                      ? t("Archived storefront capture", "تصویر آرشیوی فروشگاه")
                      : t("Project preview", "پیش‌نمایش پروژه"))}
                </figcaption>
            </figure>
          </header>
          <nav className={styles.caseRail} aria-label={t("In this case study", "بخش‌های مطالعهٔ موردی")}>
            {sections.map((entry) => (
              <SectionLink href={"#" + entry.id} key={entry.id}>
                {entry.name}
              </SectionLink>
            ))}
          </nav>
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
                {techLogos.length > 0 && (
                  <div id="technology" className={styles.techFacts}>
                    <dt>{t("Tech stack", "فناوری‌ها")}</dt>
                    <dd>
                      <ul className={styles.techLogos} aria-label={t("Tech stack", "فناوری‌ها")}>
                        {techLogos.map(tag => (
                          <li key={tag} title={tag}><ProjectStackMark tag={tag} /><span className="sr-only">{tag}</span></li>
                        ))}
                      </ul>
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
          {hasRakhtroozWalkthrough && (
            <section className={`${styles.section} ${styles.walkthrough}`} id="walkthrough" aria-labelledby="walkthrough-title">
              <p className={styles.storyEyebrow}>{t("Real storefront", "نمای واقعی فروشگاه")}</p>
              <h2 id="walkthrough-title">{t("Rakhtrooz in motion", "رخت‌روز در حرکت")}</h2>
              <p className={styles.walkthroughIntro}>{t(
                "Two complete native homepage recordings — desktop and mobile, from the opening campaign to the footer.",
                "دو ضبط واقعی و کامل از صفحهٔ اصلی، در دسکتاپ و موبایل؛ از بنر آغازین تا فوتر فروشگاه."
              )}</p>
              <div className={styles.walkthroughGrid}>
                <figure className={styles.walkthroughDesktop} data-rakhtrooz-recording="desktop">
                  <video controls playsInline muted preload="none" poster="/video/projects/rakhtrooz-home-desktop.webp"
                    aria-label={t("Rakhtrooz desktop homepage recording", "ویدیوی صفحهٔ اصلی رخت‌روز در دسکتاپ")}
                    width={1920} height={1080}>
                    <source src="/video/projects/rakhtrooz-home-desktop.mp4" type="video/mp4" />
                  </video>
                  <figcaption><span>{t("Desktop", "دسکتاپ")}</span><small dir="ltr">16:9 · 0:28</small></figcaption>
                </figure>
                <figure className={styles.walkthroughMobile} data-rakhtrooz-recording="mobile">
                  <video controls playsInline muted preload="none" poster="/video/projects/rakhtrooz-home-mobile.webp"
                    aria-label={t("Rakhtrooz mobile homepage recording", "ویدیوی صفحهٔ اصلی رخت‌روز در موبایل")}
                    width={1080} height={1920}>
                    <source src="/video/projects/rakhtrooz-home-mobile.mp4" type="video/mp4" />
                  </video>
                  <figcaption><span>{t("Mobile", "موبایل")}</span><small dir="ltr">9:16 · 0:26</small></figcaption>
                </figure>
              </div>
            </section>
          )}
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
              <p className={styles.storyEyebrow}>{t("Behind the work", "پشت صحنهٔ کار")}</p>
              <h2 id="implementation-title">{t("How the project took shape", "پروژه چگونه شکل گرفت")}</h2>
              <div className={styles.storyBoard}>
                <div className={styles.storyBrief}>
                  <div>
                    <h3><Compass size={17} aria-hidden="true" />{t("Context", "زمینهٔ پروژه")}</h3>
                    <p>{detail.context}</p>
                  </div>
                  <div>
                    <h3><Frame size={17} aria-hidden="true" />{t("Scope", "دامنهٔ کار")}</h3>
                    <p>{detail.scope}</p>
                  </div>
                </div>
                <div className={styles.storyBody} data-has-shot={Boolean(storyShot)}>
                  <div className={styles.storyChoices}>
                    <h3 className={styles.storyLabel}>{t("Key decisions", "تصمیم‌های کلیدی")}</h3>
                    <ol className={styles.storyTimeline}>
                      {detail.decisions.map((decision, i) => (
                        <li key={decision.title}>
                          <span className={styles.storyStep} aria-hidden="true">{digits.format(i + 1)}</span>
                          <div><h4>{decision.title}</h4><p>{decision.body}</p></div>
                        </li>
                      ))}
                    </ol>
                  </div>
                  {storyShot && (
                    <figure className={styles.storyFigure} data-portrait={storyShot.kind === "mobile"}>
                      <div className={styles.storyVisual}>
                        <Image src={storyShot.src} alt={storyShot.alt} width={storyShot.width} height={storyShot.height}
                          sizes={storyShot.kind === "mobile" ? "220px" : "(max-width: 760px) 90vw, 480px"} />
                      </div>
                      <figcaption>{storyShot.caption}</figcaption>
                      <SectionLink href="#gallery-title">
                        {t("Explore the gallery", "مرور گالری")}<MoveUpRight size={14} aria-hidden="true" />
                      </SectionLink>
                    </figure>
                  )}
                </div>
                <aside className={styles.storyNote} aria-labelledby="evidence-title">
                  <ScanLine size={20} aria-hidden="true" />
                  <div>
                    <h3 id="evidence-title">{t("Evidence & limits", "شواهد و محدودیت‌ها")}</h3>
                    <p>{detail.verification}</p>
                  </div>
                </aside>
              </div>
            </section>
          )}
          {shots.length > 0 && (
            <section className={`${styles.section} ${styles.gallerySection}`} aria-labelledby="gallery-title">
              <h2 id="gallery-title">{t("Inside the project", "از نزدیک")}</h2>
              <CaseStudyGallery shots={shots} fa={fa} />
            </section>
          )}
          {project.slug === "petros" && (
            <details className={styles.petrosStudy}>
              <summary>{t("See the About page’s 3D motion", "دیدن حرکت سه‌بعدی صفحهٔ دربارهٔ پطروس")}</summary>
              <video controls playsInline muted preload="none" poster="/images/case-studies/petros/about-3d-desktop.webp" aria-label={t("Petros About page motion study", "مرور موشن صفحهٔ دربارهٔ پطروس")}>
                <source src="/video/projects/petros-mobile.webm?cut=slow-study" media="(max-width: 700px)" type="video/webm" />
                <source src="/video/projects/petros-mobile.mp4?cut=slow-study" media="(max-width: 700px)" type="video/mp4" />
                <source src="/video/projects/petros.webm?cut=slow-study" type="video/webm" />
                <source src="/video/projects/petros.mp4?cut=slow-study" type="video/mp4" />
              </video>
            </details>
          )}
          {relatedPost && (
            <aside className={styles.journalLink} aria-label={t("Related article", "مقالهٔ مرتبط")}>
              <p>{t("Related article", "مقالهٔ مرتبط")}</p>
              <Link href={path("/blog/" + relatedPost.slug)} prefetch={false}>
                <span><strong>{relatedPost.title}</strong><small>{relatedPost.description}</small></span><ArrowUpRight size={22} aria-hidden />
              </Link>
            </aside>
          )}
          <Link href={path(`/projects/${next.slug}`)} className={styles.next} prefetch={false}>
            <Image src={next.cover} alt="" width={300} height={180} sizes="150px" />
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
