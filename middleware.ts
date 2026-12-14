import { NextResponse, type NextRequest } from "next/server"
import { heroEntryHeader } from "./lib/hero-mix"
import { barePath, countryLocale, isCrawler, isLocale, isLocalizedPath, localPath, localeHeader, preferenceCookie } from "./lib/locale"

function redirectNoCache(destination: URL) {
  const response = NextResponse.redirect(destination, 307)
  response.headers.set("Cache-Control", "private, no-store")
  return response
}

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const persian = path === "/fa" || path.startsWith("/fa/")
  const englishAlias = path === "/en" || path.startsWith("/en/")
  const internal = barePath(path)
  if (englishAlias && isLocalizedPath(internal)) {
    const destination = request.nextUrl.clone()
    destination.pathname = "/language/en"
    destination.search = ""
    destination.searchParams.set("next", internal + request.nextUrl.search)
    return redirectNoCache(destination)
  }
  if (!persian && isLocalizedPath(internal) && !/\.[a-z0-9]{2,8}$/i.test(internal)) {
    const saved = request.cookies.get(preferenceCookie)?.value
    const forwardedCountry = request.headers.get("cf-ray") && request.headers.get("cf-ipcountry")
    const country = forwardedCountry && /^[A-Z]{2}$/.test(forwardedCountry) && forwardedCountry !== "XX"
      ? forwardedCountry
      : request.headers.get("x-vercel-ip-country") || request.geo?.country || null
    const firstLanguage = isLocale(saved) ? saved : countryLocale(country)
    const isDocument = request.method === "GET" || request.method === "HEAD"
    if (firstLanguage === "fa" && isDocument && !isCrawler(request.headers.get("user-agent"))) {
      const destination = request.nextUrl.clone()
      destination.pathname = localPath(internal, "fa")
      return redirectNoCache(destination)
    }
  }
  const headers = new Headers(request.headers)
  headers.set(localeHeader, persian ? "fa" : "en")
  headers.set(heroEntryHeader, internal === "/" ? "1" : "0")
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ["/", "/fa/:path*", "/en/:path*", "/projects/:path*", "/tools/:path*", "/blog/:path*", "/about"],
}
