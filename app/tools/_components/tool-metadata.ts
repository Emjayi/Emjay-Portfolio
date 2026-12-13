import type { Metadata } from "next"
import { generateMetadata } from "@/lib/seo-utils"
import { getTool } from "./tools-data"

export function toolMetadata(id: string): Metadata {
  const tool = getTool(id)
  return tool ? generateMetadata({ title: tool.title, description: tool.description, canonical: "/tools/" + tool.id }) : {}
}
