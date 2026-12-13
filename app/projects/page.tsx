import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { workProjects, experiments } from "@/lib/solo-projects"
import { caseStudies } from "@/lib/case-studies"
import { caseStudiesFa, projectName, projectCategory } from "@/lib/case-studies-fa"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import type { CSSProperties } from "react"
import { LanguageSwitcher } from "@/app/components/language-switcher"
import styles from "./[slug]/project.module.css"

export function generateMetadata() {
  const locale = getLocale()
  return seo({
    locale, title: locale === "fa" ? "پروژه‌ها و مطالعات موردی" : "Projects & Case Studies",
    description: locale === "fa"
      ? "گزیدهٔ پروژه‌های طراحی محصول و توسعهٔ فول‌استک محمدجواد سپاهی، از سامانه‌های مدیریت کسب‌وکار و فروشگاه اینترنتی تا سه‌بعدی تعاملی و ابزارهای مرورگر."
      : "Selected full-stack and product design work by Emjay Sepahi, including SaaS, e-commerce, real-time 3D and independent browser experiments.",
    canonical: "/projects",
  })
}

export default function ProjectIndex() {
  const locale = getLocale()
  const fa = locale === "fa"
  const t = (en: string, persian: string) => fa ? persian : en
  const path = (value: string) => localPath(value, locale)
  const digits = new Intl.NumberFormat(fa ? "fa-IR" : "en", { minimumIntegerDigits: 2 })
  return <main className={styles.page}><div className={styles.container}>
    <nav className={styles.nav} aria-label={t("Portfolio", "نمونه‌کارها")}><Link href={path("/")} prefetch={false}>{fa ? <ArrowRight size={16} /> : <ArrowLeft size={16} />} {t("Home", "خانه")}</Link><div><Link href={path("/tools")} prefetch={false}>{t("Tools", "ابزارها")}</Link><LanguageSwitcher /></div></nav>
    <header className={styles.header}><p className={styles.kicker}>{t("PORTFOLIO", "نمونه‌کارها")} <span /> {t("WORK INDEX", "فهرست پروژه‌ها")}</p><h1>{t("Selected work.", "منتخب پروژه‌ها")}</h1><p className={styles.lede}>{t("Product design and full-stack development, from local storefronts to multi-tenant platforms and interactive 3D.", "طراحی محصول و توسعهٔ فول‌استک، از فروشگاه‌های محلی تا پلتفرم‌های چندکسب‌وکاری و تجربه‌های سه‌بعدی تعاملی.")}</p></header>
    <section aria-labelledby="work-title">
      <div className={styles.listHeading}><h2 id="work-title">{t("Case studies", "مطالعات موردی")}</h2><span>{new Intl.NumberFormat(fa ? "fa-IR" : "en").format(workProjects.length)} {t("projects", "پروژه")}</span></div>
      <div className={styles.cards}>
        {workProjects.map((project, i) => <Link key={project.slug} className={styles.card} href={path(`/projects/${project.slug}`)} prefetch={false} style={{ "--tile-color": "color" in project ? project.color : "#442354" } as CSSProperties}>
          {project.slug !== "sol-studio" ? <div className={styles.thumb}><Image src={project.cover} alt="" width={960} height={600} sizes="(max-width: 700px) 94vw, (max-width: 1300px) 45vw, 590px" loading={i < 2 ? "eager" : "lazy"} /></div> : <div className={styles.privateThumb}>{t("Private workspace", "فضای کاری خصوصی")}</div>}
          <div className={styles.cardCopy}><p className={styles.kicker}>{digits.format(i + 1)} / {projectCategory(project.category, fa)}</p><h3>{projectName(project.slug, project.title, fa)}<ArrowUpRight size={21} /></h3><p>{(fa ? caseStudiesFa : caseStudies)[project.slug]?.summary ?? project.description}</p></div>
        </Link>)}
      </div>
    </section>
    <section className={styles.section} aria-labelledby="lab-title"><div className={styles.listHeading}><h2 id="lab-title">{t("Experiments", "تجربه‌ها")}</h2><Link href={path("/tools")} prefetch={false}>{t("Browse all tools", "همهٔ ابزارها")} <ArrowUpRight size={15} /></Link></div>
      <div className={styles.experiments}>{experiments.map(project => <Link href={path(project.link)} prefetch={false} key={project.link}><span>{projectName(project.link.split("/").pop() ?? "", project.title, fa)}<small>{projectCategory(project.category, fa)}</small></span><ArrowUpRight size={18} /></Link>)}</div>
    </section>
  </div></main>
}
