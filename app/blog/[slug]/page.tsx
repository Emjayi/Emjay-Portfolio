import Image from "next/image"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import BlogSidebar from "@/app/components/blog/BlogSidebar"
import { getPostBySlug } from "@/lib/blog-utils"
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

  return (
    <main className={`${styles.rail} pb-20`}>
      <article>
        <header className={styles.hero}><div>
          <p className={styles.kicker}>{post.category}</p>
          <h1 className={`${styles.title} ${styles.gradient}`}>{post.title}</h1>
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
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className={`${styles.panel} ${styles.articlePanel}`}>
            <div className="prose prose-invert max-w-none break-words prose-a:text-violet-300 prose-p:leading-loose">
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
