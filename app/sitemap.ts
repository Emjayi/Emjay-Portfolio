import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog-utils"
import { workProjects, experiments } from "@/lib/solo-projects"
import { localPath, type Locale } from "@/lib/locale"
import { siteOrigin } from "@/lib/site"
import { toolbox } from "@/lib/toolbox/catalog"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/projects", "/tools", "/blog", "/about", "/skills", "/skills/context-handoff", "/developers",
    ...workProjects.map(project => "/projects/" + project.slug),
    ...experiments.map(experiment => experiment.link),
    ...toolbox.map(tool => "/tools/" + tool.id),
  ]
  const variants = (path: string, lastModified?: string): MetadataRoute.Sitemap =>
    (["en", "fa"] as const).map((locale: Locale) => ({
      url: new URL(localPath(path, locale), siteOrigin).href,
      lastModified,
      alternates: { languages: {
        en: new URL(localPath(path, "en"), siteOrigin).href,
        fa: new URL(localPath(path, "fa"), siteOrigin).href,
      } },
    }))
  return [
    ...Array.from(new Set(paths)).flatMap(path => variants(path)),
    ...getAllPosts().flatMap(post => variants("/blog/" + post.slug, post.date)),
  ]
}
