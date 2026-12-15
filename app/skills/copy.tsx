"use client"

import { useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import s from "@/app/components/resource-library/library.module.css"

export default function CopyPrompt({value,fa,kind="install"}:{value:string;fa:boolean;kind?:"install"|"example"}) {
  const [status,setStatus]=useState<"idle"|"copied"|"manual">("idle")
  const textRef=useRef<HTMLTextAreaElement>(null)
  const title=kind==="install"?(fa?"نصب آسان":"Easy install"):(fa?"کپی نمونه":"Copy example")
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setStatus("copied")
    } catch {
      setStatus("manual")
      requestAnimationFrame(()=>{textRef.current?.focus();textRef.current?.select()})
    }
  }
  return <div className={s.copyWrap}>
    <button type="button" className={kind==="install"?s.installButton:s.action} onClick={copy}>
      {status==="copied"?<Check size={16} aria-hidden/>:<Copy size={16} aria-hidden/>}
      {status==="copied"?(fa?"دستور کپی شد":"Prompt copied"):title}
    </button>
    <span role="status" className={s.copyStatus}>{status==="copied"?(fa?"در چت ایجنت خود بچسبانید.":"Paste it into your agent’s chat."):status==="manual"?(fa?"این متن را دستی کپی کنید.":"Copy this text manually."):""}</span>
    {status==="manual"&&<textarea ref={textRef} rows={3} dir="ltr" className={s.manualCopy} readOnly value={value} aria-label={fa?"متن دستور":"Prompt text"}/>}
  </div>
}
