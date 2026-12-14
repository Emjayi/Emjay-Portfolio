"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDownToLine, Image as ImageIcon, Upload } from "lucide-react"
import { useToolLocale } from "../_components/tool-locale"
import s from "../studio.module.css"

type Format="image/webp"|"image/jpeg"|"image/png"
type Output={ url:string; size:number; width:number; height:number; ext:string }
const supported = new Set(["image/jpeg","image/png","image/webp"])
const maxBytes=16*1024*1024

export default function ImageCompressor() {
  const { t,n }=useToolLocale()
  const [file,setFile]=useState<File|null>(null),[out,setOutput]=useState<Output|null>(null)
  const [format,setFormat]=useState<Format>("image/webp"),[quality,setQuality]=useState(82),[dimension,setDimension]=useState(1600)
  const [busy,setBusy]=useState(false),[message,setMessage]=useState("")
  const url=useRef<string|null>(null),seq=useRef(0),input=useRef<HTMLInputElement>(null)
  function clearResult(){if(url.current)URL.revokeObjectURL(url.current);url.current=null;setOutput(null)}
  useEffect(()=>()=>{seq.current++;if(url.current)URL.revokeObjectURL(url.current)},[])
  function select(next?:File) {
    if(!next)return
    seq.current++; setBusy(false);clearResult();setMessage("")
    if(!supported.has(next.type)||next.size>maxBytes){
      setFile(null);setMessage(t("Choose a JPG, PNG, or WebP up to 16 MiB.","یک فایل JPG، PNG یا WebP تا ۱۶ مگابایت انتخاب کنید."));return
    }
    setFile(next)
  }
  async function compress() {
    if(!file||busy)return
    const job=++seq.current
    clearResult();setMessage("");setBusy(true)
    try{
      const image=await createImageBitmap(file)
      try{
        if(job!==seq.current)return
        if(!image.width||!image.height||image.width*image.height>48_000_000)throw new Error()
        const ratio=Math.min(1,dimension/Math.max(image.width,image.height))
        const canvas=document.createElement("canvas")
        canvas.width=Math.max(1,Math.round(image.width*ratio));canvas.height=Math.max(1,Math.round(image.height*ratio))
        const context=canvas.getContext("2d")
        if(!context)throw new Error()
        if(format==="image/jpeg"){context.fillStyle="#fff";context.fillRect(0,0,canvas.width,canvas.height)}
        context.drawImage(image,0,0,canvas.width,canvas.height)
        const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,format,quality/100))
        if(job!==seq.current)return
        if(!blob)throw new Error()
        const ext=blob.type==="image/jpeg"?"jpg":blob.type==="image/webp"?"webp":"png"
        const local=URL.createObjectURL(blob)
        url.current=local
        setOutput({url:local,size:blob.size,width:canvas.width,height:canvas.height,ext})
      }finally{image.close()}
    }catch{if(job===seq.current)setMessage(t("Could not process this image. Try a smaller JPG, PNG, or WebP.","پردازش تصویر ممکن نشد. یک فایل JPG، PNG یا WebP کوچک‌تر را امتحان کنید."))}
    finally{if(job===seq.current)setBusy(false)}
  }
  return <div className={s.workbench}>
    <form className={s.pane} onSubmit={event=>{event.preventDefault();void compress()}}>
      <div className={s.paneHead}><div><span className={s.index}>01</span><h2>{t("Source","ورودی")}</h2></div></div>
      <button type="button" className={s.placeholder} onClick={()=>input.current?.click()} onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();select(event.dataTransfer.files[0])}}>
        <Upload size={22} aria-hidden/><span>{file?file.name:t("Drop or choose an image","تصویر را بکشید یا انتخاب کنید")}</span>
        <small>{file?`${n(Math.ceil(file.size/1024))} KB`:t("JPG, PNG or WebP up to 16 MiB","JPG، PNG یا WebP تا ۱۶ مگابایت")}</small>
      </button>
      <input ref={input} hidden tabIndex={-1} type="file" accept="image/jpeg,image/png,image/webp" aria-label={t("Choose image","انتخاب تصویر")} onChange={event=>{select(event.target.files?.[0]);event.target.value=""}} />
      <label className={s.field}>{t("Output format","قالب خروجی")}<select value={format} onChange={e=>{setFormat(e.target.value as Format);clearResult()}} disabled={busy}><option value="image/webp">WebP</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG</option></select></label>
      <label className={s.field}>{t("Longest side limit","حد ضلع بزرگ‌تر")}<select dir="ltr" value={dimension} onChange={e=>{setDimension(+e.target.value);clearResult()}} disabled={busy}><option value={2400}>2400 px</option><option value={1600}>1600 px</option><option value={1200}>1200 px</option><option value={800}>800 px</option></select></label>
      {format!=="image/png"&&<label className={s.field}>{t("Quality","کیفیت")}: {n(quality)}%<input type="range" dir="ltr" min={35} max={100} step={1} value={quality} onChange={e=>{setQuality(+e.target.value);clearResult()}} disabled={busy}/></label>}
      <div className={s.paneFoot}><button type="submit" disabled={!file||busy} className={s.primary}>{busy?t("Processing…","در حال پردازش…"):t("Compress image","فشرده‌سازی تصویر")}</button></div>
      {message&&<p role="alert" className={s.error}>{message}</p>}
    </form>
    <section className={s.pane} aria-label={t("Compressed image","تصویر فشرده‌شده")}>
      <div className={s.paneHead}><div><span className={s.index}>02</span><h2>{t("Result","خروجی")}</h2></div></div>
      {out&&file?<><img className={s.mediaPreview} src={out.url} alt={t("Compressed image preview","پیش‌نمایش تصویر فشرده‌شده")}/>
        <p className={s.footnote}><bdi dir="ltr">{n(Math.ceil(file.size/1024))} KB → {n(Math.ceil(out.size/1024))} KB · {out.width} × {out.height}</bdi></p>
        {out.size>=file.size&&<p className={s.footnote}>{t("This result is not smaller. Try a lower dimension or WebP.","این خروجی کوچک‌تر نیست. اندازهٔ کمتر یا WebP را امتحان کنید.")}</p>}
        <div className={s.paneFoot}><a className={s.quiet} href={out.url} download={`${file.name.replace(/\.[^.]+$/,"")}-compact.${out.ext}`}><ArrowDownToLine size={16} aria-hidden/>{t("Download image","دانلود تصویر")}</a></div>
      </>:<div className={s.placeholder}><ImageIcon size={22} aria-hidden/><p>{t("A preview will appear here.","پیش‌نمایش اینجا دیده می‌شود.")}</p></div>}
    </section>
  </div>
}
