import { randomUUID } from "node:crypto"
import { NextResponse } from "next/server"
import { database, inboxHeaders, limitSeconds, notifyAboutMessage, isNativePost, readSubmission, sameOrigin, takeLimit } from "@/lib/portfolio-inbox"

export const runtime = "nodejs"
export const maxDuration = 30

function reply(request: Request, status: number, error?: string) {
  if (isNativePost(request) && status !== 403) {
    const done = new URL("/contact/sent", request.url)
    done.searchParams.set("status", error ?? "ok")
    return NextResponse.redirect(done, {status: 303, headers: inboxHeaders})
  }
  return NextResponse.json(error ? { error } : { ok: true }, {status, headers: inboxHeaders})
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(request, 403, "unavailable")
  const b = await readSubmission(request)
  if (!b) return reply(request, 400, "invalid")
  if (b.website) return reply(request, 201)
  const name = typeof b.name === "string" ? b.name.trim() : ""
  const email = typeof b.email === "string" ? b.email.trim() : ""
  const message = typeof b.message === "string" ? b.message.trim() : ""
  const id = isNativePost(request) ? randomUUID() : typeof b.id === "string" ? b.id : ""
  if (!name || name.length > 90 || /[\r\n\u0000]/.test(name) ||
      email.length > 160 || !/^[^\s@<>(),;:\\"]+@[^\s@<>(),;:\\"]+\.[^\s@<>(),;:\\"]+$/.test(email) ||
      !message || message.length > 2500 || message.includes("\u0000") ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id)) return reply(request, 400, "invalid")
  try {
    if (!await takeLimit(request, "contact-total", limitSeconds, 36, true) ||
        !await takeLimit(request, "contact-visitor", 3600, 5)) return reply(request, 429, "rate")
    const rows = await database()`INSERT INTO portfolio_contact (id, name, email, message)
      VALUES (${id}, ${name}, ${email}, ${message}) ON CONFLICT (id) DO NOTHING RETURNING id`
    if (rows.length) await notifyAboutMessage(id).catch(() => false)
    return reply(request, 201)
  } catch { return reply(request, 503, "unavailable") }
}
