import { readSkill } from "../../source"

export function GET(_: Request, { params }: { params: { slug: string } }) {
  const body = readSkill(params.slug)
  if (body === null) return new Response("Skill not found", { status: 404 })
  return new Response(body, { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Content-Disposition": 'attachment; filename="SKILL.md"',
    "X-Content-Type-Options": "nosniff",
  } })
}
