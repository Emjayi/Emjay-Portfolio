export type Locale = "en" | "fa"
export const localeHeader = "x-portfolio-locale"
export const preferenceCookie = "portfolio-language"

export function isLocale(value?: string | null): value is Locale {
  return value === "en" || value === "fa"
}

export function barePath(path: string) {
  return path.replace(/^\/(?:fa|en)(?=\/|[?#]|$)/, "") || "/"
}

export function localPath(path: string, locale: Locale) {
  if (!path.startsWith("/") || path.startsWith("//")) return path
  const bare = barePath(path)
  if (locale === "en") return bare.startsWith("/") ? bare : "/" + bare
  if (bare === "/") return "/fa"
  return "/fa" + bare
}

export function isLocalizedPath(path: string) {
  return path === "/" || /^\/(?:projects|tools|blog|about|skills|developers)(?:\/|$)/.test(path)
}

export function countryLocale(country: string | null): Locale {
  return country?.toUpperCase() === "IR" ? "fa" : "en"
}

export function isCrawler(userAgent: string | null) {
  // Avoid moving search crawlers away from explicit indexable language URLs.
  return /(?:googlebot|bingbot|duckduckbot|yandexbot|baiduspider|slurp|applebot|oai-searchbot)/i.test(userAgent ?? "")
}
