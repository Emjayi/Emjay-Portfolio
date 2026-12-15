import Image from "next/image"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import BlogSidebar from "@/app/components/blog/BlogSidebar"
import { getPostBySlug } from "@/lib/blog-utils"
import { localPath } from "@/lib/locale"
import { siteOrigin } from "@/lib/site"
import { getLocale } from "@/lib/locale-server"
import { generateMetadata as seo } from "@/lib/seo-utils"
import styles from "../blog.module.css"

type PageProps = { params: { slug: string } }

export function generateMetadata({ params }: PageProps) {
  const locale = getLocale()
  const post = getPostBySlug(params.slug, locale)
  if (!post) return {}
  return seo({
    locale, title: post.title, description: post.description,
    canonical: "/blog/" + post.slug, type: "article",
    ogImage: post.image, publishedTime: new Date(post.date).toISOString(),
  })
}

export default function Page({ params }: PageProps) {
  const locale = getLocale()
  const fa = locale === "fa"
  const post = getPostBySlug(params.slug, locale)
  if (!post) notFound()
  const date = new Intl.DateTimeFormat(fa ? "fa-IR" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(post.date))

  const articleUrl = new URL(localPath("/blog/" + post.slug, locale), siteOrigin).href
  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: [new URL(post.image, siteOrigin).href],
    author: {
      "@type": "Person",
      name: post.author,
      url: new URL(localPath("/", locale), siteOrigin).href,
    },
    inLanguage: locale === "fa" ? "fa-IR" : "en-US",
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    url: articleUrl,
    articleSection: post.category,
    keywords: post.tags,
  }

  return (
    <main className={`${styles.rail} pb-20`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }} />
      <article>
        <div className={styles.articleLead}>
        <header className={styles.hero}><div>
          <p className={styles.kicker}>{post.category}</p>
          <h1 data-page-title className={styles.title}>{post.title}</h1>
          <p className={styles.deck}>{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
            <span>{post.author}</span><span aria-hidden="true">·</span><time dateTime={post.date}>{date}</time>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-300" aria-label={fa ? "برچسب‌ها" : "Tags"}>
            {post.tags.map((tag) => <li key={tag} className="rounded-full border border-zinc-700 px-3 py-1.5"><bdi>{tag}</bdi></li>)}
          </ul>
        </div></header>
        <div className={`${styles.media} ${styles.panel} ${styles.articleMedia}`}>
          <Image src={post.image} fill sizes="(max-width: 1280px) 100vw, 1280px" alt="" priority className="object-cover" />
        </div>
        </div>
        <div className={styles.reading}>
          <div className={`${styles.panel} ${styles.articlePanel}`}>
            <div className="prose prose-invert max-w-none break-words prose-a:text-amber-300 prose-p:leading-loose">
              <ReactMarkdown components={{
                h1: ({ children }) => <h2>{children}</h2>,
                pre: ({ children }) => <pre dir="ltr" className="max-w-full overflow-x-auto text-left">{children}</pre>,
                code: ({ children, className }) => <code dir="ltr" className={className}>{children}</code>,
              }}>
                {post.content.replace(/^# [^\n]+\n+/, "")}
              </ReactMarkdown>
            </div>
          </div>
          <BlogSidebar currentSlug={post.slug} locale={locale} />
        </div>
      </article>
    </main>
  )
}
