import { NextRequest, NextResponse } from "next/server"
import { consumeInboxCode, hasInboxSession, inboxCookie, inboxHeaders, issueSession, notifyAboutMessage, isNativePost, readSubmission, sameOrigin, sendInboxCode, sessionSeconds, takeLimit } from "@/lib/portfolio-inbox"

export const runtime = "nodejs"
export const maxDuration = 30

function reply(request: Request, status: number, error?: string) {
  if (isNativePost(request) && status !== 403) {
    const done = new URL("/contact/inbox", request.url)
    if (error) done.searchParams.set("status", error)
    return NextResponse.redirect(done, {status: 303, headers: inboxHeaders})
  }
  return NextResponse.json(error ? { error } : { ok: true }, {status, headers: inboxHeaders})
}
const cookieOptions = { httpOnly: true, secure: true, sameSite: "strict" as const, path: "/" }

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return reply(request, 403, "forbidden")
  const b = await readSubmission(request)
  if (!b) return reply(request, 400, "invalid")
  try {
    if (b.action === "code") {
      if (!await takeLimit(request, "inbox-code-daily", 86400, 12, true) ||
          !await takeLimit(request, "inbox-code-window", 180, 1, true)) return reply(request, 429, "rate")
      await sendInboxCode()
      return reply(request, 200)
    }
    if (b.action === "login") {
      if (!await takeLimit(request, "inbox-try-global", 900, 48, true) ||
          !await takeLimit(request, "inbox-try-visitor", 900, 10)) return reply(request, 429, "rate")
      if (typeof b.code !== "string" || !await consumeInboxCode(b.code.trim())) return reply(request, 401, "code")
      const response = reply(request, 200)
      response.cookies.set(inboxCookie, issueSession(), {...cookieOptions, maxAge: sessionSeconds})
      return response
    }
    if (!hasInboxSession(request.cookies.get(inboxCookie)?.value)) return reply(request, 401, "forbidden")
    if (b.action === "logout") {
      const response = reply(request, 200)
      response.cookies.set(inboxCookie, "", {...cookieOptions, maxAge: 0})
      return response
    }
    if (b.action === "retry" && typeof b.id === "string" && /^[a-f0-9-]{36}$/i.test(b.id)) {
      return await notifyAboutMessage(b.id) ? reply(request, 200) : reply(request, 503, "unavailable")
    }
    return reply(request, 400, "invalid")
  } catch { return reply(request, 503, "unavailable") }
}
