"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, LayoutGrid, List, Lock, Play } from "lucide-react"
import { ProjectLink } from "@/app/components/project-navigation"
import { ProjectMotionPoster, ProjectMotionPreview } from "@/app/components/project-motion-preview"
import { projectPreview } from "@/lib/project-previews"
import styles from "./work.module.css"

type Work = {
  slug: string
  title: string
  href: string
  category: string
  group: string
  summary: string
  cover: string | null
}

const filters = [
  ["all", "All", "همه"],
  ["products", "Products", "محصولات"],
  ["commerce", "Commerce", "فروشگاه‌ها"],
  ["websites", "Websites", "وب‌سایت‌ها"],
]

export function WorkGallery({ projects, fa }: { projects: Work[]; fa: boolean }) {
  const [filter, setFilter] = useState("all")
  const [list, setList] = useState(false)
  const visible = projects.filter((project) => filter === "all" || project.group === filter)

  return (
    <section aria-labelledby="gallery-title" id="work-title">
      <h2 className="sr-only" id="gallery-title">
        {fa ? "مطالعات موردی" : "Case studies"}
      </h2>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label={fa ? "نوع پروژه" : "Project type"}>
          {filters.map(([id, en, persian]) => (
            <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {fa ? persian : en}
            </button>
          ))}
        </div>
        <span className="sr-only" role="status">
          {new Intl.NumberFormat(fa ? "fa-IR" : "en").format(visible.length)} {fa ? "پروژه" : "projects"}
        </span>
        <div className={styles.views} role="group" aria-label={fa ? "نوع نمایش" : "Layout"}>
          <button
            type="button"
            aria-label={fa ? "نمای شبکه‌ای" : "Grid view"}
            aria-pressed={!list}
            onClick={() => setList(false)}
          >
            <LayoutGrid size={18} />
          </button>
          <button
            type="button"
            aria-label={fa ? "نمای فهرست" : "List view"}
            aria-pressed={list}
            onClick={() => setList(true)}
          >
            <List size={20} />
          </button>
        </div>
      </div>
      <div className={list ? styles.list : styles.grid}>
        {visible.map((project, i) => {
          const clip = list ? undefined : projectPreview(project.slug)
          return (
          <article key={project.slug}>
            <ProjectLink className={styles.card} href={project.href} aria-labelledby={project.slug + "-title"}>
              <div className={styles.stage} data-slug={project.slug}>
                {project.cover || clip ? (
                  <div className={styles.preview} data-project-media={project.slug}>
                    {clip ? <>
                      <ProjectMotionPoster clip={clip} alt="" eager={i < 2} />
                      <ProjectMotionPreview clip={clip} />
                    </> : project.cover && <Image
                      src={project.cover}
                      fill
                      alt=""
                      loading={i < 2 ? "eager" : "lazy"}
                      sizes={list ? "100px" : "(max-width: 720px) 80vw, (max-width: 1400px) 39vw, 525px"}
                    />}
                  </div>
                ) : (
                  <div className={styles.private}>
                    <Lock size={19} aria-hidden />
                    <span>{fa ? "فضای کاری خصوصی" : "Private workspace"}</span>
                  </div>
                )}
              </div>
              <div className={styles.copy}>
                <div>
                  <h3 id={project.slug + "-title"}>{project.title}</h3>
                  <span>{project.category}</span>
                  {clip && <span className={styles.motionBadge}>
                    <Play size={11} fill="currentColor" aria-hidden /> {fa ? "ویدیو" : "Video preview"}
                  </span>}
                </div>
                <ArrowUpRight className={styles.arrow} aria-hidden />
              </div>
              <p>{project.summary}</p>
            </ProjectLink>
          </article>
          )
        })}
      </div>
    </section>
  )
}
