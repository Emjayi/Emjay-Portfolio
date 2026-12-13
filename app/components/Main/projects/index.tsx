"use client"

import { projects, other_projects } from "@/content/data"
import Card from "./Card"
import Link from "next/link"
import CardCollab from "./CardCollab"
import { useReducedMotion, useScroll, useTransform, motion } from "framer-motion"
import { localPath, type Locale } from "@/lib/locale"
import { projectCopyFa } from "./home-project-copy"
import { projectSlug } from "@/lib/solo-projects"

export default function Projects({ locale }: { locale: Locale }) {
  const fa = locale === "fa"
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return <>
    <motion.div style={reducedMotion ? {} : { y }} id="projects">
      <h2 className="text-4xl text-center my-4">{fa ? "پروژه‌های مستقل" : "Solo Projects"}</h2>
      <Link href={localPath("/projects", locale)} className="mx-auto mb-24 mt-5 block w-fit rounded-full border border-zinc-500/40 px-5 py-3 text-sm">
        {fa ? "همهٔ مطالعه‌های موردی" : "Explore all case studies"}
      </Link>
      {projects.filter(project => project.title !== "Sol Studio").map((project, i) => <Card
        key={project.title}
        {...project}
        i={i}
        locale={locale}
        projectTitle={fa ? projectCopyFa[project.title]?.title ?? project.title : project.title}
        description={fa ? projectCopyFa[project.title]?.description ?? project.description : project.description}
      />)}
    </motion.div>
    <motion.div style={reducedMotion ? {} : { y }} id="collaborations">
      <h2 className="text-3xl text-center mt-72 mb-4">{fa ? "همکاری‌ها و پروژه‌های آزمایشی" : "Collaborations and Other Projects"}</h2>
      <div className="md:grid md:grid-rows-2 md:grid-cols-3 gap-4">
        {other_projects.map((project, i) => <CardCollab
          key={project.title}
          {...project}
          title={fa ? projectCopyFa[project.title]?.title ?? project.title : project.title}
          link={localPath(project.link.startsWith("/") ? project.link : `/projects/${projectSlug(project.title)}`, locale)}
          i={i}
        />)}
      </div>
    </motion.div>
  </>
}
