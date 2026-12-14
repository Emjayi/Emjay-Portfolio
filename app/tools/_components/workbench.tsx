"use client"
import { useRef, useState } from "react"
import { ArrowDownToLine, ArrowRight, Clipboard, FlaskConical, FolderOpen, LockKeyhole, RotateCcw } from "lucide-react"
import { findWorkbench } from "@/lib/toolbox/catalog"
import { bytes, diffText, inputLimit, runTool, ToolError, type DiffLine, type Result, type WorkbenchTool } from "@/lib/toolbox/transforms"
import type { Locale } from "@/lib/locale"
import s from "../studio.module.css"

const errors = {
  depth:["JSON is nested too deeply (48 levels max).","ساختار JSON نباید بیش از ۴۸ سطح تودرتو باشد."],
  empty:["Add text to process.","برای شروع متن وارد کنید."],
  length:["The input or generated output is too large.","ورودی یا خروجی ساخته‌شده بیش از حد بزرگ است."],
  mode:["Choose a supported output format.","قالب خروجی مجاز را انتخاب کنید."],
  json:["That is not valid JSON. Remove code fences and check quotes and commas.","JSON معتبر نیست. کادر کد را بردارید و گیومه‌ها و ویرگول‌ها را بررسی کنید."],
  precision:["An integer cannot be represented safely. Quote exact numbers and IDs, then try again.","عدد صحیح با دقت کافی قابل نمایش نیست. عدد و شناسهٔ دقیق را داخل گیومه بگذارید."],
  rows:["CSV needs a non-empty array of up to 1,000 objects.","CSV به آرایه‌ای شامل ۱ تا ۱۰۰۰ آبجکت نیاز دارد."],
  columns:["CSV needs between 1 and 64 column names.","CSV به ۱ تا ۶۴ نام ستون نیاز دارد."],
  diff:["Compare at most 700 lines on each side.","در هر نسخه حداکثر ۷۰۰ خط را مقایسه کنید."],
} as const

export function Workbench({id,locale}:{id:WorkbenchTool;locale:Locale}) {
  const fa = locale === "fa", t = (en:string,faText:string) => fa ? faText : en
  const item = findWorkbench(id), copy = item[locale]
  const number = new Intl.NumberFormat(fa ? "fa-IR" : "en")
  const [input,setInput] = useState(""), [secondary,setSecondary] = useState("")
  const [mode,setMode] = useState("format")
  const [result,setResult] = useState<Result|null>(null)
  const [diff,setDiff] = useState<DiffLine[]>([])
  const [error,setError] = useState(""), [message,setMessage] = useState("")
  const upload = useRef<HTMLInputElement>(null)
  const outputArea = useRef<HTMLTextAreaElement>(null)
  const request = useRef(0)
  const textFormat = id === "json-formatter" ? mode === "csv" ? "csv" : "json" : id === "context-pack" ? "md" : id === "text-diff" ? "diff" : "txt"
  const hasExtra = id === "context-pack" || id === "text-diff"
  const inputSize = bytes(input)+bytes(secondary)
  const runLabel = {
    "context-pack":t("Build context pack","ساخت بستهٔ زمینه"),"transcript-cleaner":t("Clean transcript","پاک‌سازی رونوشت"),
    "redact-text":t("Mask contact details","پوشاندن اطلاعات تماس"),"json-formatter":t("Run JSON tool","پردازش JSON"),"text-diff":t("Compare versions","مقایسهٔ نسخه‌ها"),
  }[id]

  function invalidate() { setResult(null);setDiff([]);setError("");setMessage(""); }
  function run() {
    request.current++
    setError("");setMessage("")
    try {
      const next = runTool({tool:id,input,secondary,mode:id === "json-formatter" ? mode : undefined})
      if (id === "text-diff") setDiff(diffText(input,secondary))
      setResult(next)
    } catch (e) {
      setResult(null);setDiff([])
      setError(e instanceof ToolError ? errors[e.code][fa ? 1 : 0] : t("Could not process the input.","پردازش ورودی ممکن نشد."))
    }
  }
  async function openFile(file?:File) {
    if (!file) return
    invalidate()
    const sequence = ++request.current
    if (file.size > inputLimit) {setError(t("Choose a text file of 64 KiB or less.","فایل متنی تا ۶۴ کیبی‌بایت انتخاب کنید."));return}
    try {
      const text = new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer())
      if (sequence !== request.current) return
      setInput(text)
      setMessage(t("File loaded locally.","فایل روی دستگاه خوانده شد."))
    } catch { if(sequence === request.current) setError(t("Could not read that file as UTF-8.","فایل به‌صورت UTF-8 خوانده نشد.")) }
  }
  async function copyResult() {
    if (!result) return
    try {await navigator.clipboard.writeText(result.output);setMessage(t("Copied.","کپی شد."))}
    catch {
      if (outputArea.current) {outputArea.current.focus();outputArea.current.select()}
      setMessage(t("Clipboard unavailable. Select and copy the result, or download it.","دسترسی به کلیپ‌بورد ممکن نیست. نتیجه را انتخاب و کپی یا دانلود کنید."))
    }
  }
  function download() {
    if (!result) return
    const url=URL.createObjectURL(new Blob([result.output],{type:"text/plain;charset=utf-8"}))
    const a=document.createElement("a")
    a.href=url; a.download=`${id}.${textFormat}`; a.click()
    window.setTimeout(() => URL.revokeObjectURL(url),5000)
  }
  return <div className={s.workbench}>
    <form className={s.pane} onSubmit={e=>{e.preventDefault();run()}} onKeyDown={e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){e.preventDefault();run()}}}>
      <div className={s.paneHead}><div><span className={s.index}>01</span><h2>{t("Source","ورودی")}</h2></div>
        <div className={s.subactions}>
          <button type="button" onClick={()=>{request.current++;setInput(item.example);setSecondary(item.reference??"");invalidate()}}><FlaskConical size={15} aria-hidden />{t("Example","مثال")}</button>
          <button type="button" onClick={()=>upload.current?.click()}><FolderOpen size={15} aria-hidden />{t("Open file","بازکردن فایل")}</button>
          <input aria-label={t("Open file","بازکردن فایل")} tabIndex={-1} hidden ref={upload} type="file" accept=".txt,.md,.json,.srt,.vtt,.csv,.diff,text/plain,application/json,text/vtt" onChange={e=>{void openFile(e.target.files?.[0]);e.target.value=""}} />
        </div>
      </div>
      {id === "json-formatter" && <fieldset className={s.mode}><legend className="sr-only">{t("Output format","قالب خروجی")}</legend>
        {[["format",t("Format","مرتب")],["minify",t("Minify","فشرده")],["csv","CSV"]].map(([key,name])=>
          <label key={key}><input type="radio" name="json-mode" value={key} checked={mode===key} onChange={()=>{setMode(key);invalidate()}} />{name}</label>)}
      </fieldset>}
      <label className={s.field}>{copy.input}
        <textarea dir={id==="json-formatter"?"ltr":"auto"} rows={hasExtra?6:11} spellCheck={false} maxLength={inputLimit} value={input} onChange={e=>{request.current++;setInput(e.target.value);invalidate()}} />
      </label>
      {hasExtra && <label className={s.field}>{copy.extra}
        <textarea dir="auto" rows={5} spellCheck={false} maxLength={inputLimit} value={secondary} onChange={e=>{request.current++;setSecondary(e.target.value);invalidate()}} />
      </label>}
      <div className={s.paneFoot}>
        <button className={s.primary} type="submit" disabled={!(input.trim()||id==="text-diff"&&secondary.trim())||inputSize>inputLimit}>{runLabel}<ArrowRight size={16} aria-hidden /></button>
        <button className={s.quiet} type="button" disabled={!input&&!secondary} onClick={()=>{request.current++;setInput("");setSecondary("");invalidate()}}><RotateCcw size={15} aria-hidden />{t("Clear","پاک کردن")}</button>
      </div>
      <small className={s.footnote} dir="ltr">{number.format(inputSize)} / {number.format(inputLimit)} {t("bytes","بایت")}</small>
      {(error||inputSize>inputLimit)&&<p className={s.error} role="alert">{error||t("This input is over 64 KiB.","حجم ورودی بیشتر از ۶۴ کیبی‌بایت است.")}</p>}
    </form>
    <section className={s.pane} aria-labelledby="result-title">
      <div className={s.paneHead}><div><span className={s.index}>02</span><h2 id="result-title">{t("Result","خروجی")}</h2></div><span className={s.filetype}>{textFormat.toUpperCase()}</span></div>
      {result ? <>
        {id==="text-diff" ? <pre className={s.diff} dir="auto" aria-label={t("Line-by-line changes","تغییرات خط به خط")}>{diff.slice(0,200).map((line,i)=><span className={s[line.kind]} key={i}>{line.kind==="add"?"+ ":line.kind==="remove"?"− ":"  "}{line.text}{"\n"}</span>)}</pre> :
          <textarea ref={outputArea} readOnly dir={id==="json-formatter"?"ltr":"auto"} rows={12} className={s.result} aria-label={t("Generated result","نتیجهٔ ساخته‌شده")} value={result.output} />}
        {id==="text-diff" && diff.length>200 && <small className={s.footnote}>{t("Preview shows the first 200 lines. Copy or download for the full diff.","پیش‌نمایش فقط ۲۰۰ خط اول را نشان می‌دهد؛ مقایسهٔ کامل را کپی یا دانلود کنید.")}</small>}
        <p className={s.footnote}>{number.format(result.stats.lines)} {t("lines","خط")}{result.stats.replacements !== undefined ? ` · ${number.format(result.stats.replacements)} ${t("masked","پوشانده‌شده")}` : ""}</p>
      </> : <div className={s.placeholder}><LockKeyhole size={23} aria-hidden /><p>{t("Your result will appear here.","نتیجه اینجا نمایش داده می‌شود.")}</p><small>{t("The browser tools don’t send your inputs to a server.","ابزار مرورگر ورودی شما را به سرور نمی‌فرستد.")}</small></div>}
      <div className={s.paneFoot}><button className={s.quiet} type="button" onClick={copyResult} disabled={!result?.output}><Clipboard size={16} aria-hidden />{t("Copy result","کپی خروجی")}</button>
        <button className={s.quiet} type="button" onClick={download} disabled={!result?.output}><ArrowDownToLine size={16} aria-hidden />{t("Download","دانلود")}</button></div>
      <small role="status" className={s.footnote}>{message}</small>
    </section>
  </div>
}
