import { headers } from "next/headers"
import { localeHeader, type Locale } from "./locale"

export function getLocale(): Locale {
  try {
    return headers().get(localeHeader) === "fa" ? "fa" : "en"
  } catch (error) {
    // Metadata evaluated by an older module at import time has no current visitor.
    // Do not swallow Next's dynamic rendering signal from actual page renders.
    if (error instanceof Error && error.message.includes("outside a request scope")) return "en"
    throw error
  }
}
