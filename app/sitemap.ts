import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog-utils"
import { workProjects, experiments } from "@/lib/solo-projects"
import { siteOrigin } from "@/lib/site"
import { toolList } from "@/app/tools/_components/tools-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/projects", "/tools", "/blog",
    ...workProjects.map(project => "/projects/" + project.slug),
    ...experiments.map(experiment => experiment.link),
    ...toolList.map(tool => "/tools/" + tool.id),
  ]
  return [
    ...Array.from(new Set(paths), path => ({ url: new URL(path, siteOrigin).href })),
    ...getAllPosts().map(post => ({ url: new URL("/blog/" + post.slug, siteOrigin).href, lastModified: post.date })),
  ]
}
