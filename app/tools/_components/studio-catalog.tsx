"use client"
import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Braces, Clapperboard, Code2, FileDiff, FileImage, Layers3, ScanLine, Search } from "lucide-react"
import { groups, toolbox } from "@/lib/toolbox/catalog"
import { localPath, type Locale } from "@/lib/locale"
import s from "../studio.module.css"

const icons = {"context-pack":Layers3,"transcript-cleaner":Clapperboard,"redact-text":ScanLine,"json-formatter":Braces,"text-diff":FileDiff,"regex-tester":Code2,"img-compressor":FileImage}
function normal(s:string){return s.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u200c\u200d]/g," ").replace(/\p{M}/gu,"")}
export function StudioCatalog({locale}:{locale:Locale}) {
  const fa=locale==="fa", t=(en:string,faText:string)=>fa?faText:en
  const [query,setQuery]=useState(""),[group,setGroup]=useState<keyof typeof groups|"all">("all")
  const filtered=toolbox.filter(item=>(group==="all"||item.group===group) &&
    normal(query.trim()).split(/\s+/).every(term=>normal([item.en.title,item.fa.title,item[locale].summary,item.id].join(" ")).includes(term)))
  return <>
    <div className={s.filters}>
      <label className={s.search}><Search size={17} aria-hidden /><input type="search" placeholder={t("Find a tool…","جست‌وجوی ابزار…")} aria-label={t("Find a tool","جست‌وجوی ابزار")} value={query} onChange={e=>setQuery(e.target.value)} /></label>
      <div className={s.segments} aria-label={t("Filter tools","فیلتر ابزارها")}>
        {(["all",...Object.keys(groups)] as const).map(key=><button key={key} type="button" aria-pressed={group===key} onClick={()=>setGroup(key as keyof typeof groups|"all")}>{key==="all"?t("All","همه"):groups[key as keyof typeof groups][locale]}</button>)}
      </div>
    </div>
    <ul className={s.cards}>
      {filtered.map(item=>{const Icon=icons[item.id];return <li key={item.id}><Link href={localPath("/tools/"+item.id,locale)} className={s.card} data-kind={item.group}>
        <div><span className={s.iconBox}><Icon size={22} aria-hidden /></span><ArrowUpRight className={s.cardArrow} size={19} aria-hidden /></div>
        <h2>{item[locale].title}</h2><p>{item[locale].summary}</p>
        <div className={s.meta}><span>{groups[item.group][locale]}</span>{item.api&&<span>API</span>}</div>
      </Link></li>})}
    </ul>
    {!filtered.length&&<p role="status" className={s.empty}>{t("No matching tools. Try a shorter search.","ابزاری پیدا نشد. عبارت کوتاه‌تری امتحان کنید.")}</p>}
  </>
}
