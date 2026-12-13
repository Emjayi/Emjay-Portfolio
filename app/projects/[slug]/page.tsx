import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, ArrowRight, Github } from "lucide-react"
import { workProjects } from "@/lib/solo-projects"
import { caseStudies } from "@/lib/case-studies"
import { projectGalleries } from "@/lib/project-gallery"
import { siteOrigin } from "@/lib/site"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { ThemeSwitcher } from "@/app/components/theme-switcher"
import type { CSSProperties } from "react"
import styles from "./project.module.css"

type Props = { params: { slug: string } }
export function generateStaticParams() { return workProjects.map(({ slug }) => ({ slug })) }

export function generateMetadata({ params }: Props): Metadata {
  const project = workProjects.find(p => p.slug === params.slug)
  if (!project) return {}
  return seo({ title: project.title + " Case Study", description: caseStudies[project.slug]?.summary || project.description, canonical: "/projects/" + project.slug, ogImage: project.cover })
}

export default function ProjectPage({ params }: Props) {
  const index = workProjects.findIndex(p => p.slug === params.slug)
  if (index < 0) notFound()
  const project = workProjects[index]
  const study = caseStudies[project.slug]
  const shots = projectGalleries[project.slug] ?? []
  const [hero, ...gallery] = shots
  const next = workProjects[(index + 1) % workProjects.length]
  const summary = study?.summary ?? project.description
  const isCollaboration = study?.status === "Collaboration"
  const url = siteOrigin + "/projects/" + project.slug
  const schema = [
    { "@context": "https://schema.org", "@type": "CreativeWork", name: project.title, description: summary, url, [isCollaboration ? "contributor" : "creator"]: { "@type": "Person", name: project.author, url: siteOrigin }, image: new URL(project.cover, siteOrigin).href, genre: project.category },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteOrigin },
      { "@type": "ListItem", position: 2, name: "Projects", item: siteOrigin + "/projects" },
      { "@type": "ListItem", position: 3, name: project.title, item: url },
    ] },
  ]
  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={styles.container}>
        <nav className={styles.nav} aria-label="Portfolio">
          <Link href="/projects"><ArrowLeft size={16} /> All projects</Link>
          <div><Link href="/tools">Tools</Link><ThemeSwitcher /></div>
        </nav>
        <header className={styles.header}>
          <p className={styles.kicker}>CASE STUDY <span /> {String(index + 1).padStart(2, "0")}</p>
          <h1>{project.title}</h1>
          <p className={styles.lede}>{summary}</p>
          <div className={styles.actions}>
            {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={16} /></a>}
            {project.git_link && <a href={project.git_link} target="_blank" rel="noopener noreferrer"><Github size={16} /> Source code</a>}
            <a href="#overview">Explore the case study <ArrowRight size={15} /></a>
          </div>
        </header>
        {project.slug !== "sol-studio" && <figure className={styles.hero} style={{ viewTransitionName: `project-${project.slug}` } as CSSProperties} data-project-media={project.slug}>
          <div style={{ backgroundColor: "color" in project ? project.color : undefined }}>
            <Image src={hero?.src ?? project.cover} alt={hero?.alt ?? `${project.title} website`} width={hero?.width ?? 1440} height={hero?.height ?? 900} sizes="(max-width: 700px) 94vw, (max-width: 1300px) 95vw, 1200px" priority />
          </div>
          <figcaption>{hero?.caption ?? (project.slug === "guard-home" ? "Archived storefront capture" : "Project preview")}</figcaption>
        </figure>}
        <dl className={styles.facts}>
          <div><dt>{isCollaboration ? "Portfolio contributor" : "Credit"}</dt><dd>{project.author}</dd></div>
          <div><dt>Category</dt><dd>{project.category}</dd></div>
          <div><dt>Project type</dt><dd>{study?.status ?? "Web project"}</dd></div>
        </dl>
        <section className={styles.overview} id="overview">
          <p className={styles.kicker}>01 / OVERVIEW</p>
          <div className={styles.editorial}>
            <div><h2>The challenge</h2><p>{study?.challenge ?? summary}</p></div>
            <div><h2>The approach</h2><p>{study?.approach ?? project.body}</p></div>
          </div>
        </section>
        {study && study.highlights.length > 0 && <section className={styles.section}>
          <p className={styles.kicker}>02 / DESIGN DECISIONS</p>
          <h2>{isCollaboration ? "Project highlights" : "What I built"}</h2>
          <div className={styles.features}>{study.highlights.map(([name, detail], i) => <article key={name}><span>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{detail}</p></article>)}</div>
        </section>}
        {gallery.length > 0 && <section className={styles.section} aria-labelledby="gallery-title">
          <p className={styles.kicker}>03 / SCREEN DETAILS</p>
          <h2 id="gallery-title">Inside the project</h2>
          <div className={styles.gallery}>
            {gallery.map(shot => <figure key={shot.src} data-kind={shot.kind ?? "desktop"}>
              <a href={shot.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${shot.caption} at full size`}>
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 700px) 93vw, (max-width: 1300px) 46vw, 580px" />
              </a>
              <figcaption>{shot.caption}</figcaption>
            </figure>)}
          </div>
        </section>}
        <section className={styles.section}>
          <h2>Technology &amp; focus</h2>
          <ul className={styles.stack}>{(study?.stack ?? project.tags.split(",").map(tag => tag.trim())).map(tag => <li key={tag}>{tag}</li>)}</ul>
        </section>
        <Link href={`/projects/${next.slug}`} className={styles.next}><span>Next case study<strong>{next.title}</strong></span><ArrowUpRight size={30} /></Link>
      </div>
    </main>
  )
}
