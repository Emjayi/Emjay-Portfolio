import type { Metadata } from "next"
import { generateMetadata } from "@/lib/seo-utils"
import { getLocale } from "@/lib/locale-server"
import { getTool, toolCopy } from "./tools-data"

export function toolMetadata(id: string): Metadata {
  const tool = getTool(id)
  if (!tool) return {}
  const copy = toolCopy(tool, getLocale())
  return generateMetadata({ title: copy.title, description: copy.description, canonical: "/tools/" + tool.id })
}
