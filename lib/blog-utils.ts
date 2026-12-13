import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import type { Locale } from "./locale"

const enPostsDirectory = path.join(process.cwd(), "app/_posts")
const faPostsDirectory = path.join(process.cwd(), "app/_posts-fa")

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  image: string
  content: string
}

function loadPosts(directory: string): BlogPost[] {
  return fs.readdirSync(directory)
    .filter((name) => /^[\w-]+\.md$/.test(name))
    .map((name) => {
      const { data, content } = matter(fs.readFileSync(path.join(directory, name), "utf8"))
      const list = typeof data.tags === "string" ? data.tags.split(",") : data.tags
      return {
        slug: name.replace(/\.md$/, ""),
        title: String(data.title || ""),
        description: String(data.description || ""),
        date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || ""),
        author: String(data.author || ""),
        category: String(data.category || ""),
        image: String(data.image || "/social-card.webp").replace(/^\/public(?=\/)/, ""),
        tags: Array.isArray(list) ? list.map((tag: unknown) => String(tag).trim()).filter(Boolean) : [],
        content,
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getAllPosts(locale: Locale = "en"): BlogPost[] {
  if (locale === "fa") return loadPosts(faPostsDirectory)
  return loadPosts(enPostsDirectory)
}

export function getPostBySlug(slug: string, locale: Locale = "en"): BlogPost | null {
  return getAllPosts(locale).find((post) => post.slug === slug) ?? null
}

export function getPostsByCategory(category: string, locale: Locale = "en"): BlogPost[] {
  return getAllPosts(locale).filter((post) => post.category === category)
}

export function getPostsByTag(tag: string, locale: Locale = "en"): BlogPost[] {
  return getAllPosts(locale).filter((post) => post.tags.includes(tag))
}
