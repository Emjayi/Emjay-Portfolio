import { readSkill } from "../../source"

export function GET(request: Request, { params }: { params: { slug: string } }) {
  const body = readSkill(params.slug)
  if (body === null) return new Response("Skill not found", { status: 404 })
  const inline = new URL(request.url).searchParams.get("view") === "1"
  return new Response(body, { headers: {
    "Content-Type": inline ? "text/plain; charset=utf-8" : "text/markdown; charset=utf-8",
    ...(inline ? {} : { "Content-Disposition": 'attachment; filename="SKILL.md"' }),
    "X-Content-Type-Options": "nosniff",
  } })
}
