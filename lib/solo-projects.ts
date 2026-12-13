import { projects } from "@/content/data"

export function projectSlug(title: string) {
  return title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export function projectCover(src: string) {
  return `/images/projects/${src.replace(/\.[^.]+$/, ".webp")}`
}

export const soloProjects = projects.map(project => ({
  ...project,
  slug: projectSlug(project.title),
  cover: projectCover(project.src),
  video: (project as typeof project & { video?: string }).video,
  gallery: (project.images ?? []) as string[],
}))

import { other_projects } from "@/content/data"
export const collaborations = other_projects.filter(project => project.link.startsWith("https://")).map(project => ({
  ...project, slug: projectSlug(project.title), cover: project.image, video: undefined, gallery: [] as string[],
}))
export const workProjects = [...soloProjects, ...collaborations]
export const experiments = other_projects.filter(project => project.link.startsWith("/projects/"))
