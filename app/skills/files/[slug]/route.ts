import { skills } from "../../content"

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const skill = skills.find((entry) => entry.slug === params.slug)
  if (!skill) return new Response("Skill not found", { status: 404 })
  return new Response(skill.body, { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Content-Disposition": 'attachment; filename="SKILL.md"',
    "X-Content-Type-Options": "nosniff",
  } })
}
