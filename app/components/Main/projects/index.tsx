"use client"

import { projects, other_projects } from "@/content/data"
import Card from "./Card"
import Link from "next/link"
import CardCollab from "./CardCollab"
import { localPath, type Locale } from "@/lib/locale"
import { projectCopyFa } from "./home-project-copy"
import { orderPortfolioProjects, projectSlug } from "@/lib/solo-projects"

export default function Projects({ locale }: { locale: Locale }) {
  const fa = locale === "fa"
  const homeCollaborations = orderPortfolioProjects(other_projects.filter((project) => !project.link.startsWith("/")))
  const homeExperiments = other_projects.filter((project) => project.link.startsWith("/"))
  return <>
    <section id="projects" className="mobile-project-stack">
      <h2 className="text-4xl text-center my-4">{fa ? "پروژه‌های مستقل" : "Selected work"}</h2>
      <Link href={localPath("/projects", locale)} prefetch={false} className="mx-auto mb-24 mt-5 block w-fit rounded-full border border-zinc-500/40 px-5 py-3 text-sm">
        {fa ? "همهٔ مطالعه‌های موردی" : "Explore all case studies"}
      </Link>
      {orderPortfolioProjects(projects).map((project, i) => <Card
        key={project.title}
        {...project}
        i={i}
        locale={locale}
        projectTitle={fa ? projectCopyFa[project.title]?.title ?? project.title : project.title}
        description={fa ? projectCopyFa[project.title]?.description ?? project.description : project.description}
      />)}
    </section>
    <section id="collaborations" className="mobile-project-stack">
      <h2 className="text-3xl text-center mb-10">{fa ? "همکاری‌ها و پروژه‌های آزمایشی" : "Collaborations & experiments"}</h2>
      <div className="mobile-collab-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...homeCollaborations, ...homeExperiments].map((project, i) => <CardCollab
          key={project.title}
          {...project}
          i={i}
          title={fa ? projectCopyFa[project.title]?.title ?? project.title : project.title}
          link={localPath(project.link.startsWith("/") ? project.link : `/projects/${projectSlug(project.title)}`, locale)}
        />)}
      </div>
    </section>
  </>
}
