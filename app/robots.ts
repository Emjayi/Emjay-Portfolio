import type { MetadataRoute } from "next"
import { siteOrigin } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  const publicPages = { allow: "/", disallow: ["/api/"] }
  return {
    rules: [
      { userAgent: "*", ...publicPages },
      // Search inclusion is independent of training crawler settings.
      { userAgent: "OAI-SearchBot", ...publicPages },
    ],
    sitemap: siteOrigin + "/sitemap.xml",
  }
}
