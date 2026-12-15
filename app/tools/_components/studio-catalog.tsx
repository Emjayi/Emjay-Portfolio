"use client"
import { useState } from "react"
import { Search } from "lucide-react"
import { ResourceCard } from "@/app/components/resource-library"
import library from "@/app/components/resource-library/library.module.css"
import blog from "@/app/blog/blog.module.css"
import { toolArt } from "./resource-art"
import { groups, toolbox } from "@/lib/toolbox/catalog"
import { localPath, type Locale } from "@/lib/locale"
import s from "../studio.module.css"

function normal(s:string){return s.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\u200d]/g," ").replace(/\p{M}/gu,"")}
export function StudioCatalog({locale}:{locale:Locale}) {
  const fa=locale==="fa", t=(en:string,faText:string)=>fa?faText:en
  const [query,setQuery]=useState(""),[group,setGroup]=useState<keyof typeof groups|"all">("all")
  const filtered=toolbox.filter(item=>(group==="all"||item.group===group) &&
    normal(query.trim()).split(/\s+/).every(term=>normal([item.en.title,item.fa.title,item[locale].summary,item.id].join(" ")).includes(term)))
  return <>
    <div className={`${s.filters} ${library.toolbar}`}>
      <label className={s.search}><Search size={17} aria-hidden /><input type="search" placeholder={t("Find a tool…","جست‌وجوی ابزار…")} aria-label={t("Find a tool","جست‌وجوی ابزار")} value={query} onChange={e=>setQuery(e.target.value)} /></label>
      <div className={s.segments} aria-label={t("Filter tools","فیلتر ابزارها")}>
        {(["all",...Object.keys(groups)] as const).map(key=><button key={key} type="button" className={blog.chip} aria-pressed={group===key} onClick={()=>setGroup(key as keyof typeof groups|"all")}>{key==="all"?t("All","همه"):groups[key as keyof typeof groups][locale]}</button>)}
      </div>
    </div>
    <div className={`${blog.gallery} ${library.gallery}`}>
      {filtered.map(item=><ResourceCard key={item.id}
        href={localPath("/tools/"+item.id,locale)} art={toolArt[item.id]} title={item[locale].title}
        summary={item[locale].summary} badge={groups[item.group][locale]+(item.api?" · API":"")}
        label={t("Open tool","باز کردن ابزار")} />)}
    </div>
    {!filtered.length&&<p role="status" className={s.empty}>{t("No matching tools. Try a shorter search.","ابزاری پیدا نشد. عبارت کوتاه‌تری امتحان کنید.")}</p>}
  </>
}
