import { neon } from "@neondatabase/serverless"
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto"

export const inboxCookie = "__Host-portfolio-inbox"
export const sessionSeconds = 60 * 60 * 24 * 7
export const limitSeconds = 60 * 60 * 24
export const inboxHeaders = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" }
export type ContactMessage = { id: string; name: string; email: string; message: string; created_at: string | Date; notified_at: string | Date | null }

export function database() {
  const url = process.env.PORTFOLIO_INBOX_DATABASE_URL
  if (!url) throw new Error("Inbox storage is unavailable")
  return neon(url, { fetchOptions: { cache: "no-store", signal: AbortSignal.timeout(8000) } })
}

function digest(value: string) {
  const secret = process.env.PORTFOLIO_INBOX_SECRET
  if (!secret || secret.length < 32) throw new Error("Inbox signing is unavailable")
  return createHmac("sha256", secret).update(value).digest("base64url")
}

export function issueSession() {
  const value = `${Math.floor(Date.now() / 1000) + sessionSeconds}.${randomBytes(12).toString("base64url")}`
  return `${value}.${digest("session:" + value)}`
}

export function hasInboxSession(cookie?: string) {
  const m = /^(\d{10})\.([A-Za-z0-9_-]{16})\.([A-Za-z0-9_-]{43})$/.exec(cookie ?? "")
  if (!m || Number(m[1]) <= Math.floor(Date.now() / 1000) || !process.env.PORTFOLIO_INBOX_SECRET) return false
  return timingSafeEqual(Buffer.from(m[3]), Buffer.from(digest(`session:${m[1]}.${m[2]}`)))
}

export function sameOrigin(request: Request) {
  try {
    const origin = request.headers.get("origin")
    const host = new URL(request.url)
    if (!origin) return false
    return origin === host.origin || [ "https://www.emjayi.ir", "https://emjayi.ir" ].includes(origin) &&
      [ "emjayi.ir", "www.emjayi.ir" ].includes(host.hostname)
  } catch { return false }
}

export function isNativePost(request: Request) {
  return request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") ?? false
}

export async function readSubmission(request: Request) {
  const native = isNativePost(request)
  if (!native && !request.headers.get("content-type")?.startsWith("application/json")) return null
  const reader = request.body?.getReader()
  if (!reader) return null
  const decoder = new TextDecoder()
  let size = 0
  let body = ""
  try {
    while (true) {
      const chunk = await reader.read()
      if (chunk.done) break
      size += chunk.value.byteLength
      if (size > 16_384) { await reader.cancel(); return null }
      body += decoder.decode(chunk.value, { stream: true })
    }
    body += decoder.decode()
    if (native) return Object.fromEntries(new URLSearchParams(body))
    const result = JSON.parse(body)
    return result && typeof result === "object" && !Array.isArray(result) ? result as Record<string, unknown> : null
  } catch { return null }
  finally { reader.releaseLock() }
}

export async function takeLimit(request: Request, scope: string, seconds: number, max: number, global = false) {
  const who = (request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || "unknown").split(",")[0].slice(0, 96)
  const bucket = global ? "all" : digest("ip:" + who)
  const start = Math.floor(Date.now() / 1000 / seconds) * seconds
  const sql = database()
  const rows = await sql`INSERT INTO portfolio_contact_limits (scope, bucket, interval_start, hits)
    VALUES (${scope}, ${bucket}, ${start}, 1)
    ON CONFLICT (scope, bucket, interval_start) DO UPDATE SET hits = portfolio_contact_limits.hits + 1
    WHERE portfolio_contact_limits.hits < ${max} RETURNING hits`
  return rows.length > 0
}

export async function sendInboxEmail(subject: string, text: string, key: string, replyTo?: string) {
  const token = process.env.PORTFOLIO_RESEND_API_KEY
  const recipient = process.env.PORTFOLIO_INBOX_EMAIL
  const sender = process.env.PORTFOLIO_INBOX_FROM
  if (!token || !recipient || !sender) throw new Error("Inbox email is unavailable")
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", cache: "no-store", signal: AbortSignal.timeout(7500),
    headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ from: sender, to: [recipient], subject, text, ...(replyTo ? {reply_to: replyTo} : {}) }),
  })
  if (!r.ok) throw new Error(`Inbox notification HTTP ${r.status}`)
  const body: { id?: string } = await r.json()
  if (!body.id) throw new Error("Inbox provider did not confirm the send")
  return body.id
}

export async function notifyAboutMessage(id: string) {
  const sql = database()
  const rows = await sql`UPDATE portfolio_contact SET last_attempt_at = now()
    WHERE id = ${id} AND notified_at IS NULL AND
    (last_attempt_at IS NULL OR last_attempt_at < now() - interval '20 seconds')
    RETURNING id, name, email, message, created_at` as ContactMessage[]
  if (!rows.length) return false
  const { name, email, message, created_at } = rows[0]
  try {
    const noticeId = await sendInboxEmail(
      "New message from emjayi.ir",
      `Name: ${name}\nReply email: ${email}\nSent: ${new Date(created_at).toISOString()}\n\n${message}\n\nInbox: https://www.emjayi.ir/contact/inbox`,
      `portfolio-contact/${id}`, email,
    )
    await database()`UPDATE portfolio_contact SET notified_at = now(), notice_id = ${noticeId} WHERE id = ${id}`
    return true
  } catch { return false }
}

export async function sendInboxCode() {
  const code = randomBytes(12).toString("base64url")
  const codeHash = digest("code:" + code)
  const sql = database()
  await sql`WITH expired_codes AS (
    DELETE FROM portfolio_inbox_codes WHERE expires_at < now()
  ), expired_windows AS (
    DELETE FROM portfolio_contact_limits WHERE interval_start < extract(epoch from now()) - 604800
  ) INSERT INTO portfolio_inbox_codes (digest, expires_at) VALUES (${codeHash}, now() + interval '15 minutes')`
  try {
    await sendInboxEmail("Your Emjayi inbox sign-in code", `Your one-time code is:\n\n${code}\n\nEnter it at https://www.emjayi.ir/contact/inbox. It expires in 15 minutes. If you didn't request it, ignore this email.`, `portfolio-access/${codeHash}`)
  } catch (error) {
    await database()`DELETE FROM portfolio_inbox_codes WHERE digest = ${codeHash}`
    throw error
  }
}

export async function consumeInboxCode(code: string) {
  if (!/^[A-Za-z0-9_-]{16}$/.test(code)) return false
  const rows = await database()`DELETE FROM portfolio_inbox_codes WHERE digest = ${digest("code:" + code)} AND expires_at > now()
    RETURNING digest`
  return rows.length === 1
}
