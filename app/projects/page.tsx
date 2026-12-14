import { SectionLink } from "@/app/theme-provider"
import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { workProjects, experiments } from "@/lib/solo-projects"
import { projectPreview } from "@/lib/project-previews"
import { caseStudies } from "@/lib/case-studies"
import { caseStudiesFa, projectName, projectCategory } from "@/lib/case-studies-fa"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { WorkGallery } from "./work-gallery"
import styles from "./work.module.css"

export function generateMetadata() {
  const locale = getLocale()
  return seo({
    locale,
    title: locale === "fa" ? "پروژه‌ها و مطالعات موردی" : "Projects & Case Studies",
    description:
      locale === "fa"
        ? "گزیدهٔ پروژه‌های طراحی محصول و توسعهٔ فول‌استک محمدجواد سپاهی، از سامانه‌های مدیریت کسب‌وکار و فروشگاه اینترنتی تا سه‌بعدی تعاملی و ابزارهای مرورگر."
        : "Selected full-stack and product design work by Emjay Sepahi, including SaaS, e-commerce, real-time 3D and independent browser experiments.",
    canonical: "/projects",
  })
}

export default function ProjectIndex() {
  const locale = getLocale()
  const fa = locale === "fa"
  const t = (en: string, persian: string) => (fa ? persian : en)
  const path = (value: string) => localPath(value, locale)
  const digits = new Intl.NumberFormat(fa ? "fa-IR" : "en")
  const projects = workProjects.map((project) => ({
    slug: project.slug,
    href: path(`/projects/${project.slug}`),
    title: projectName(project.slug, project.title, fa),
    category: projectCategory(project.category, fa),
    group: /commerce/i.test(project.category)
      ? "commerce"
      : /SaaS|Platform|Menu/.test(project.category)
        ? "products"
        : "websites",
    hasPreview: Boolean(projectPreview(project.slug)),
    cover: project.slug === "sol-studio" ? null : project.cover,
    summary: (fa ? caseStudiesFa : caseStudies)[project.slug]?.summary ?? project.description,
  }))

  return (
    <PortfolioPage locale={locale} section="projects">
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.intro}>
            <h1>
              {t("Selected work", "منتخب پروژه‌ها")}
              <span>.</span>
            </h1>
            <div>
              <span>
                {digits.format(projects.length)} {t("case studies", "مطالعهٔ موردی")}
              </span>
              <SectionLink href="#lab-title">
                {digits.format(experiments.length)} {t("experiments", "پروژهٔ آزمایشی")}{" "}
                <ArrowDown size={15} aria-hidden />
              </SectionLink>
            </div>
          </div>
          <WorkGallery projects={projects} fa={fa} />
          <section aria-labelledby="lab-title" className={styles.lab}>
            <div className={styles.heading}>
              <h2 id="lab-title">{t("Experiments", "پروژه‌های آزمایشی")}</h2>
              <Link href={path("/tools")} prefetch={false}>
                {t("Browse all tools", "همهٔ ابزارها")} <ArrowUpRight size={17} aria-hidden />
              </Link>
            </div>
            <div className={styles.experiments}>
              {experiments.map((project) => (
                <Link href={path(project.link)} prefetch={false} key={project.link}>
                  <span>
                    {projectName(project.link.split("/").pop() ?? "", project.title, fa)}
                    <small>{projectCategory(project.category, fa)}</small>
                  </span>
                  <ArrowUpRight size={19} aria-hidden />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </PortfolioPage>
  )
}
