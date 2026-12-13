import Image from "next/image"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import BlogSidebar from "@/app/components/blog/BlogSidebar"
import { getPostBySlug } from "@/lib/blog-utils"
import { getLocale } from "@/lib/locale-server"
import { generateMetadata as seo } from "@/lib/seo-utils"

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
    <main className="mx-auto max-w-7xl px-5 pb-20">
      <article>
        <header className="py-12 sm:py-16">
          <p className="mb-4 text-sm font-medium text-violet-300">{post.category}</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl xl:text-6xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-300">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
            <span>{post.author}</span><span aria-hidden="true">·</span><time dateTime={post.date}>{date}</time>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-300" aria-label={fa ? "برچسب‌ها" : "Tags"}>
            {post.tags.map((tag) => <li key={tag} className="rounded-full border border-zinc-700 px-3 py-1.5"><bdi>{tag}</bdi></li>)}
          </ul>
        </header>
        <div className="relative mb-8 aspect-[3/1] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
          <Image src={post.image} fill sizes="(max-width: 1280px) 100vw, 1280px" alt="" priority className="object-cover" />
        </div>
        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="min-w-0 rounded-3xl border border-zinc-800 bg-zinc-900 p-5 sm:p-8 lg:p-10">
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
