import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Braces, Clapperboard, Code2, FileDiff, FileImage, Layers3, ScanLine, ShieldCheck } from "lucide-react"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata } from "@/lib/seo-utils"
import { findWorkbench, groups, toolbox, type ToolId } from "@/lib/toolbox/catalog"
import { siteOrigin } from "@/lib/site"
import { Workbench } from "./workbench"
import s from "../studio.module.css"

export const icons = {"context-pack":Layers3,"transcript-cleaner":Clapperboard,"redact-text":ScanLine,"json-formatter":Braces,"text-diff":FileDiff,"regex-tester":Code2,"img-compressor":FileImage}
export function workbenchMetadata(id: ToolId) {
  const locale = getLocale(), item = findWorkbench(id)[locale]
  return generateMetadata({ locale,title: item.title,description:item.summary,canonical:"/tools/"+id })
}

export function StudioPage({id,children}:{id:ToolId;children?:ReactNode}) {
  const locale=getLocale(), fa=locale==="fa", t=(en:string,faText:string)=>fa?faText:en, path=(p:string)=>localPath(p,locale)
  const tool=findWorkbench(id), info=tool[locale], Icon=icons[id]
  const related=toolbox.filter(other=>other.id!==id).sort((a,b)=>Number(b.group===tool.group)-Number(a.group===tool.group)).slice(0,3)
  const url=siteOrigin+path("/tools/"+id)
  const schema=[{
    "@context":"https://schema.org","@type":"WebApplication","name":info.title,"description":info.summary,"url":url,"inLanguage":locale,
    "applicationCategory":"UtilitiesApplication","operatingSystem":"Any operating system with a modern web browser","isAccessibleForFree":true,
  },{
    "@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
      {"@type":"ListItem",position:1,name:t("Tools","ابزارها"),item:siteOrigin+path("/tools")},
      {"@type":"ListItem",position:2,name:info.title,item:url},
    ],
  }]
  return <main className={s.root}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <div className={s.intro}><Link className={s.back} href={path("/tools")}>{t("All tools","همهٔ ابزارها")}</Link>
      <p className={s.eyebrow}><Icon size={17} aria-hidden />{groups[tool.group][locale]}</p>
      <h1>{info.title}</h1><p className={s.lede}>{info.summary}</p>
      <div className={s.badges}><span><ShieldCheck size={14} aria-hidden />{t("Private in your browser","پردازش محلی در مرورگر")}</span>
        {tool.api && <Link href={path("/developers")}>{t("API available","دارای API")}<ArrowUpRight size={14} aria-hidden /></Link>}</div>
    </div>
    {children ?? <Workbench id={id as "context-pack"|"transcript-cleaner"|"redact-text"|"json-formatter"|"text-diff"} locale={locale}/>}
    <section className={s.notes} aria-label={t("Usage notes","راهنما")}>
      <article><h2>{t("When to use it","چه زمانی به کار می‌آید؟")}</h2><p>{info.use}</p></article>
      <article><h2>{t("How it works","چطور کار می‌کند؟")}</h2><p>{info.guide}</p></article>
      <article><h2>{t("What to watch for","نکته‌ها و محدودیت‌ها")}</h2><p>{info.limit}</p></article>
    </section>
    {tool.example && <details className={s.example}><summary>{t("View sample input","دیدن ورودی نمونه")}</summary><pre dir="auto">{tool.example}</pre></details>}
    <aside className={s.related} aria-label={t("Related tools","ابزارهای مرتبط")}><h2>{t("Keep working","ادامهٔ کار")}</h2>
      {related.map(other=><Link key={other.id} href={path("/tools/"+other.id)}>{other[locale].title}<ArrowRight size={16} aria-hidden /></Link>)}
    </aside>
  </main>
}
