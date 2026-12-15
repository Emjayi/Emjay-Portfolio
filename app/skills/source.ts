import { readFileSync } from "node:fs"
import { join } from "node:path"
import { skills } from "./content"

export const skillNames = skills.map(entry => entry.slug)
export function readSkill(slug: string) {
  const entry = skills.find(item => item.slug === slug)
  return entry ? readFileSync(join(process.cwd(), "skills", entry.slug, "SKILL.md"), "utf-8") : null
}

export function readSkillReadme() {
  return readFileSync(join(process.cwd(), "skills", "README.md"), "utf-8")
}
