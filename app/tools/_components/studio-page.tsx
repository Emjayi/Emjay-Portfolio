import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata } from "@/lib/seo-utils"
import { findWorkbench, groups, toolbox, type ToolId } from "@/lib/toolbox/catalog"
import { siteOrigin } from "@/lib/site"
import { Workbench } from "./workbench"
import s from "../studio.module.css"
import { ResourceLead } from "@/app/components/resource-library"
import blog from "@/app/blog/blog.module.css"
import library from "@/app/components/resource-library/library.module.css"
import { toolArt } from "./resource-art"

export function workbenchMetadata(id: ToolId) {
  const locale = getLocale(), item = findWorkbench(id)[locale]
  return generateMetadata({ locale,title: item.title,description:item.summary,canonical:"/tools/"+id })
}

export function StudioPage({id,children}:{id:ToolId;children?:ReactNode}) {
  const locale=getLocale(), fa=locale==="fa", t=(en:string,faText:string)=>fa?faText:en, path=(p:string)=>localPath(p,locale)
  const tool=findWorkbench(id), info=tool[locale]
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
  return <main className={`${blog.rail} ${library.library}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <ResourceLead locale={locale} backHref={path("/tools")} backLabel={t("All tools","همهٔ ابزارها")}
      art={toolArt[id]} badge={groups[tool.group][locale]} title={info.title} description={info.summary}
      jump={{id:"workbench",label:t("Open workbench","باز کردن میز کار")}}
      actions={tool.api&&<Link href={path("/developers")} className={library.action}>{t("API reference","راهنمای API")}<ArrowUpRight size={14} aria-hidden /></Link>} />
    <div id="workbench" className={`${library.workbenchAnchor} ${s.root} ${s.embedded}`}>
      <p className={s.privacyLine}><ShieldCheck size={16} aria-hidden/>{t("Runs on your device. Your input stays in this browser.","پردازش روی دستگاه شما انجام می‌شود. ورودی در همین مرورگر می‌ماند.")}</p>
      {children ?? <Workbench id={id as "context-pack"|"transcript-cleaner"|"redact-text"|"json-formatter"|"text-diff"} locale={locale}/>}
    </div>
    <section className={`${blog.panel} ${blog.articlePanel} ${s.notes}`} aria-label={t("Usage notes","راهنما")}>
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
