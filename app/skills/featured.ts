import { Layers3 } from "lucide-react"
import type { Art } from "@/app/components/resource-library"
import { skills } from "./content"
import { siteOrigin } from "@/lib/site"

export const featuredSkill = skills[0]
export const skillPath = "/skills/" + featuredSkill.slug
export const skillDownload = "/skills/files/" + featuredSkill.slug
export const skillSource = skillDownload + "?view=1"
export const installPrompt = "Install the Context Handoff skill from " + new URL(skillDownload, siteOrigin).href
export const skillArt:Art = {icon:Layers3,mark:"SKILL.MD / HANDOFF",tone:"jade",lines:["Verified state","Open risks","Next action"]}
