import { projects } from "@/content/data"

export function projectSlug(title: string) {
  // Preserve the published case-study URL and media keys when the title changes.
  if (title === "Kerpino") return "kerpino-mvp"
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
// Preserve the editorial order of all other projects. This works on both
// the combined archive and the two separate home page sections.
const closingProjectOrder = [
  "kerpino-mvp",
  "petros",
  "sol-studio",
  "takfazkala",
  "guard-home",
  "pooladsazeh",
  "morph-architects",
]

export function orderPortfolioProjects<T extends { title: string }>(entries: readonly T[]): T[] {
  const rank = (title: string) => closingProjectOrder.indexOf(projectSlug(title)) + 1
  return [...entries].sort((a, b) => rank(a.title) - rank(b.title))
}

export const workProjects = orderPortfolioProjects([...soloProjects, ...collaborations])
export const experiments = other_projects.filter(project => project.link.startsWith("/projects/"))
