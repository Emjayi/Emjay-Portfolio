import { type NextRequest, NextResponse } from "next/server"
import { barePath, isLocale, isLocalizedPath, localPath, preferenceCookie } from "@/lib/locale"

export function GET(request: NextRequest, { params }: { params: { locale: string } }) {
  const locale = params.locale
  if (!isLocale(locale)) return new Response("Not found", { status: 404 })
  const raw = request.nextUrl.searchParams.get("next") ?? "/"
  const destination = request.nextUrl.clone()
  destination.pathname = "/"
  destination.search = ""
  destination.hash = ""
  if (raw.startsWith("/") && !raw.startsWith("//") && !raw.includes("\\")) {
    const candidate = new URL(raw, request.nextUrl.origin)
    const path = barePath(candidate.pathname)
    if (candidate.origin === request.nextUrl.origin && isLocalizedPath(path)) {
      destination.pathname = localPath(path, locale)
      destination.search = candidate.search
      destination.hash = candidate.hash
    }
  }
  if (destination.pathname === "/") destination.pathname = localPath("/", locale)
  const response = new NextResponse(null, { status: 303, headers: { Location: destination.pathname + destination.search + destination.hash } })
  response.cookies.set(preferenceCookie, locale, {
    sameSite: "lax", httpOnly: true, secure: request.nextUrl.protocol === "https:",
    path: "/", maxAge: 60 * 60 * 24 * 365,
  })
  response.headers.set("Cache-Control", "private, no-store")
  return response
}
