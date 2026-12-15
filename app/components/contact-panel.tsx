"use client"

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"
import type { Locale } from "@/lib/locale"
import styles from "./contact-panel.module.css"

const address = "hello@emjayi.ir"

export function ContactPanel({ locale }: { locale: Locale }) {
  const fa = locale === "fa"
  const name = useRef<HTMLInputElement>(null)
  const email = useRef<HTMLInputElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)
  const [draft, setDraft] = useState<{ url: string; body: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const copy = fa ? {
    label: "تماس", title: "بیایید صحبت کنیم", intro: "دربارهٔ پروژه، همکاری یا یک سؤال کوتاه بنویسید.",
    form: "پیام به محمدجواد سپاهی", name: "نام", email: "ایمیل شما", message: "پیام",
    submit: "باز کردن برنامهٔ ایمیل", note: "این فرم پیش‌نویس را در برنامهٔ ایمیل شما باز می‌کند. ارسال نهایی با شماست.",
    again: "باز کردن دوبارهٔ پیش‌نویس", copyDraft: "کپی متن پیام", copied: "متن پیام کپی شد", fallback: "متن پیام را دستی کپی کنید.",
  } : {
    label: "Contact", title: "Let’s talk", intro: "Tell me about a project, a collaboration, or a question you have.",
    form: "Message Emjay Sepahi", name: "Name", email: "Your email", message: "Message",
    submit: "Open email app", note: "This opens a draft in your email app. You send it from there.",
    again: "Reopen the email draft", copyDraft: "Copy message", copied: "Message copied", fallback: "Copy the message manually.",
  }
  const [copyBlocked,setCopyBlocked] = useState(false)

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const sender = name.current?.value.trim()
    const reply = email.current?.value.trim()
    const text = message.current?.value.trim()
    if (!sender || !reply || !text) return
    const subject = (fa ? "پیام از وب‌سایت: " : "Portfolio message from ") + sender.replace(/[\r\n]+/g, " ")
    const body = `${text}\n\n${sender}\n${reply}`
    const url = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraft({ url, body }); setCopied(false); setCopyBlocked(false)
    window.location.assign(url)
  }

  return (
    <footer id="contacts" tabIndex={-1} className={styles.panel} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker}>{copy.label}</p>
          <h2 id="contact-title">{copy.title}<span aria-hidden="true">.</span></h2>
          <p>{copy.intro}</p>
          <div className={styles.links}>
            <a href={`mailto:${address}`}><Mail size={16} aria-hidden/><bdi>{address}</bdi></a>
            <a href="https://www.linkedin.com/in/emjayi/"><Linkedin size={16} aria-hidden/>LinkedIn</a>
            <a href="https://github.com/Emjayi/"><Github size={16} aria-hidden/>GitHub</a>
          </div>
        </div>
        <form className={styles.form} aria-label={copy.form} onSubmit={compose}>
          <label>{copy.name}<input ref={name} autoComplete="name" required maxLength={90} dir="auto"/></label>
          <label>{copy.email}<input ref={email} type="email" autoComplete="email" required maxLength={160} dir="ltr"/></label>
          <label>{copy.message}<textarea ref={message} rows={4} required maxLength={1000} dir="auto"/></label>
          <button type="submit">{copy.submit}<ArrowUpRight size={17} aria-hidden/></button>
          <p className={styles.note}>{copy.note}</p>
          {draft && <div className={styles.draft}>
            <a href={draft.url}>{copy.again}</a>
            <button type="button" onClick={async () => {
              try { await navigator.clipboard.writeText(draft.body); setCopied(true); setCopyBlocked(false) }
              catch { setCopyBlocked(true) }
            }}>{copied ? copy.copied : copy.copyDraft}</button>
            {copyBlocked && <label>{copy.fallback}<textarea readOnly dir="auto" value={draft.body}/></label>}
          </div>}
        </form>
      </div>
    </footer>
  )
}
