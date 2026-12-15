import Link from "next/link"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"
import { SectionLink } from "@/app/theme-provider"
import type { Locale } from "@/lib/locale"
import blog from "@/app/blog/blog.module.css"
import work from "@/app/projects/work.module.css"
import detail from "@/app/projects/[slug]/project.module.css"
import s from "./library.module.css"

export type Art = { icon:LucideIcon; mark:string; lines:readonly [string,string,string]; tone:"gold"|"jade"|"lilac"|"blue"|"rose" }
export function ResourceArchive({title,description,children,actions,language}:{title:string;description:string;children:ReactNode;actions?:ReactNode;language?:Locale}) {
  return <main lang={language} dir={language === "en" ? "ltr" : undefined} className={`${blog.rail} ${s.library}`}>
    <header className={blog.intro}>
      <h1 data-page-title>{title}<span>.</span></h1>
      <p>{description}</p>
      {actions && <div className={s.archiveLinks}>{actions}</div>}
    </header>
    {children}
  </main>
}

export function ResourceArtwork({art}:{art:Art}) {
  const Icon=art.icon
  return <div className={`${work.stage} ${s.artStage}`} data-tone={art.tone} aria-hidden="true">
    <div className={s.artOrbit}></div>
    <div dir="ltr" className={`${work.preview} ${s.artSheet}`}>
      <div className={s.artHeader}><span className={s.artDots}/><span>{art.mark}</span></div>
      <div className={s.artBody}><Icon className={s.artIcon} strokeWidth={1.35} />
        <div>{art.lines.map((line,i)=><span key={line}><small>{String(i+1).padStart(2,"0")}</small>{line}</span>)}</div>
      </div>
    </div>
  </div>
}

export function ResourceCard({href,art,title,summary,badge,label,action}:{href:string;art:Art;title:string;summary:string;badge:string;label:string;action?:ReactNode}) {
  return <article className={`${blog.panel} ${s.resourcePanel}`}>
    <Link className={`${blog.card} ${s.cardLink}`} href={href} prefetch={false}>
      <ResourceArtwork art={art}/>
      <div className={blog.cardContent}>
        <p className={s.cardKicker}>{badge}</p>
        <h2 className={blog.cardTitle}>{title}</h2>
        <p className={s.summary}>{summary}</p>
        <span className={blog.read}>{label}<ArrowUpRight size={16} aria-hidden="true"/></span>
      </div>
    </Link>
    {action && <footer className={s.cardFooter}>{action}</footer>}
  </article>
}

export function ResourceLead({locale,backHref,backLabel,art,badge,title,description,actions,jump}:{locale:Locale;backHref:string;backLabel:string;art:Art;badge:string;title:string;description:string;actions?:ReactNode;jump?:{id:string;label:string}}) {
  return <>
    <Link className={detail.back} href={backHref} prefetch={false}>{locale==="fa"?<ArrowRight size={16} aria-hidden/>:<ArrowLeft size={16} aria-hidden/>}{backLabel}</Link>
    <header className={`${blog.articleLead} ${s.detailLead}`}>
      <div className={blog.hero}>
        <p className={blog.kicker}>{badge}</p>
        <h1 data-page-title className={blog.title}>{title}</h1>
        <p className={blog.deck}>{description}</p>
        {(jump||actions) && <div className={s.detailActions}>
          {jump&&<SectionLink href={`#${jump.id}`} className={s.action}>{jump.label}<ArrowDown size={16} aria-hidden/></SectionLink>}
          {actions}
        </div>}
      </div>
      <ResourceArtwork art={art}/>
    </header>
  </>
}
