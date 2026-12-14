"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

export default function CopyPrompt({ value, fa }: {value:string; fa:boolean}) {
  const [status, setStatus] = useState("")
  return <div>
    <button type="button" onClick={async () => {
      try { await navigator.clipboard.writeText(value); setStatus(fa ? "کپی شد" : "Copied") }
      catch { setStatus(fa ? "متن را دستی کپی کنید" : "Copy the text manually") }
    }}>{status === "Copied" || status === "کپی شد" ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}{fa ? "کپی دستور" : "Copy prompt"}</button>
    <span role="status">{status}</span>
  </div>
}
