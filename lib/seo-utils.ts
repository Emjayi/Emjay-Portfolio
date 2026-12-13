import type { Metadata } from "next"
import { siteOrigin, siteName } from "./site"

type SEOProps = {
    title: string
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
    description,
    keywords = [],
    ogImage = "/social-card.webp",
    canonical,
    type = "website",
    publishedTime,
    modifiedTime,
}: SEOProps): Metadata {
    const metaTitle = `${title} | Emjay Sepahi`
    const metaDescription = description || "Keep it simple."
    const url = new URL(canonical || "/", siteOrigin).href

    return {
        title: metaTitle,
        description: metaDescription,
        keywords: keywords,
        authors: [{ name: "Emjay Sepahi" }],
        metadataBase: new URL(siteOrigin),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: url,
            siteName,
            images: [
                {
                    url: ogImage,
                    alt: `${title} - Emjay Sepahi`,
                },
            ],
            locale: "en_US",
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
