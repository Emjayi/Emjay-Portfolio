import type { Metadata } from "next"
import { siteOrigin, siteName } from "./site"
import { barePath, localPath, type Locale } from "./locale"
import { getLocale } from "./locale-server"

type SEOProps = {
    title: string
    locale?: Locale
    description: string
    keywords?: string[]
    ogImage?: string
    canonical?: string
    type?: "website" | "article" | "profile"
    publishedTime?: string
    modifiedTime?: string
}

export function generateMetadata({
    title,
    locale = getLocale(),
    description,
    keywords = [],
    ogImage = "/social-card.webp",
    canonical,
    type = "website",
    publishedTime,
    modifiedTime,
}: SEOProps): Metadata {
    const author = locale === "fa" ? "محمدجواد سپاهی" : siteName
    const metaTitle = `${title} | ${author}`
    const metaDescription = description || (locale === "fa" ? "پورتفولیوی محمدجواد سپاهی" : "Portfolio of Emjay Sepahi")
    const parsed = new URL(canonical || "/", siteOrigin)
    const path = barePath(parsed.pathname)
    const english = new URL(localPath(path, "en"), siteOrigin).href
    const persian = new URL(localPath(path, "fa"), siteOrigin).href
    const url = locale === "fa" ? persian : english

    return {
        title: metaTitle,
        description: metaDescription,
        keywords: keywords,
        authors: [{ name: author }],
        metadataBase: new URL(siteOrigin),
        alternates: {
            canonical: url,
            languages: { en: english, fa: persian, "x-default": english },
        },
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: url,
            siteName: author,
            images: [
                {
                    url: ogImage,
                    alt: `${title} - ${author}`,
                },
            ],
            locale: locale === "fa" ? "fa_IR" : "en_US",
            alternateLocale: [locale === "fa" ? "en_US" : "fa_IR"],
            type: type,
            ...(publishedTime && { publishedTime }),
            ...(modifiedTime && { modifiedTime }),
        },
        twitter: {
            card: "summary_large_image",
            title: metaTitle,
            description: metaDescription,
            images: [ogImage],
        },
    }
}

export function generateStructuredData(type: string, data: any) {
    return {
        __html: JSON.stringify(data),
    }
}
