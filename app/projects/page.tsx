import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { workProjects, experiments } from "@/lib/solo-projects"
import { caseStudies } from "@/lib/case-studies"
import { generateMetadata } from "@/lib/seo-utils"
import { ThemeSwitcher } from "@/app/components/theme-switcher"
import styles from "./[slug]/project.module.css"

export const metadata = generateMetadata({
  title: "Projects & Case Studies",
  description: "Selected full-stack and product design work by Emjay Sepahi, including SaaS, e-commerce, real-time 3D and independent browser experiments.",
  canonical: "/projects",
})

export default function ProjectIndex() {
  return <main className={styles.page}><div className={styles.container}>
    <nav className={styles.nav} aria-label="Portfolio"><Link href="/"><ArrowLeft size={16} /> Home</Link><div><Link href="/tools">Tools</Link><ThemeSwitcher /></div></nav>
    <header className={styles.header}><p className={styles.kicker}>PORTFOLIO <span /> WORK INDEX</p><h1>Selected work.</h1><p className={styles.lede}>Product design and full-stack development, from local storefronts to multi-tenant platforms and interactive 3D.</p></header>
    <section aria-labelledby="work-title">
      <div className={styles.listHeading}><h2 id="work-title">Case studies</h2><span>{workProjects.length} projects</span></div>
      <div className={styles.cards}>
        {workProjects.map((project, i) => <Link key={project.slug} className={styles.card} href={`/projects/${project.slug}`}>
          {project.slug !== "sol-studio" ? <div className={styles.thumb}><Image src={project.cover} alt="" width={960} height={600} sizes="(max-width: 700px) 94vw, (max-width: 1300px) 45vw, 590px" /></div> : <div className={styles.privateThumb}>Private workspace</div>}
          <div className={styles.cardCopy}><p className={styles.kicker}>{String(i + 1).padStart(2, "0")} / {project.category}</p><h3>{project.title}<ArrowUpRight size={21} /></h3><p>{caseStudies[project.slug]?.summary ?? project.description}</p></div>
        </Link>)}
      </div>
    </section>
    <section className={styles.section} aria-labelledby="lab-title"><div className={styles.listHeading}><h2 id="lab-title">Experiments</h2><Link href="/tools">Browse all tools <ArrowUpRight size={15} /></Link></div>
      <div className={styles.experiments}>{experiments.map(project => <Link href={project.link} key={project.link}><span>{project.title}<small>{project.category}</small></span><ArrowUpRight size={18} /></Link>)}</div>
    </section>
  </div></main>
}
