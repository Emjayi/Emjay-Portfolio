import { NextResponse } from "next/server"
import { database, inboxHeaders, limitSeconds, notifyAboutMessage, readJson, sameOrigin, takeLimit } from "@/lib/portfolio-inbox"

export const runtime = "nodejs"
export const maxDuration = 30

function reply(status: number, error?: string) {
  return NextResponse.json(error ? { error } : { ok: true }, {status, headers: inboxHeaders})
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403, "unavailable")
  const b = await readJson(request)
  if (!b) return reply(400, "invalid")
  if (b.website) return reply(201)
  const name = typeof b.name === "string" ? b.name.trim() : ""
  const email = typeof b.email === "string" ? b.email.trim() : ""
  const message = typeof b.message === "string" ? b.message.trim() : ""
  const id = typeof b.id === "string" ? b.id : ""
  if (!name || name.length > 90 || /[\r\n\u0000]/.test(name) ||
      email.length > 160 || !/^[^\s@<>(),;:\\"]+@[^\s@<>(),;:\\"]+\.[^\s@<>(),;:\\"]+$/.test(email) ||
      !message || message.length > 2500 || message.includes("\u0000") ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)) return reply(400, "invalid")
  try {
    if (!await takeLimit(request, "contact-total", limitSeconds, 36, true) ||
        !await takeLimit(request, "contact-visitor", 3600, 5)) return reply(429, "rate")
    const rows = await database()`INSERT INTO portfolio_contact (id, name, email, message)
      VALUES (${id}, ${name}, ${email}, ${message}) ON CONFLICT (id) DO NOTHING RETURNING id`
    if (rows.length) await notifyAboutMessage(id).catch(() => false)
    return reply(201)
  } catch { return reply(503, "unavailable") }
}
