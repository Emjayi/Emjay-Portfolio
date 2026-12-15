import { Layers3 } from "lucide-react"
import type { Art } from "@/app/components/resource-library"
import { skills } from "./content"

export const featuredSkill = skills[0]
export const skillPath = "/skills/" + featuredSkill.slug
export const skillRepo = "https://github.com/Emjayi/agent-workbench"
export const skillSource = skillRepo + "/tree/main/skills/" + featuredSkill.slug
export const installPrompt = "Install the Context Handoff skill from " + skillSource
export const skillArt:Art = {icon:Layers3,mark:"SKILL.MD / HANDOFF",tone:"jade",lines:["Verified state","Open risks","Next action"]}
