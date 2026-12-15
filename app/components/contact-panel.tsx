"use client"

import { ArrowUpRight } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"
import type { Locale } from "@/lib/locale"
import styles from "./contact-panel.module.css"

export function ContactForm({ locale }: { locale: Locale }) {
  const contactId = useRef<string | null>(null)
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle")
  const [error, setError] = useState("")
  const fa = locale === "fa"
  const copy = fa ? {
    form: "پیام به محمدجواد سپاهی", name: "نام", email: "ایمیل شما", message: "پیام",
    send: "ارسال پیام", sending: "در حال ارسال…", sent: "پیام ثبت شد.", invalid: "نام، ایمیل و پیام را بررسی کنید.",
    rate: "تعداد پیام‌ها زیاد است. کمی بعد دوباره تلاش کنید.", unavailable: "پیام ارسال نشد. دوباره تلاش کنید.",
  } : {
    form: "Message Emjay Sepahi", name: "Name", email: "Your email", message: "Message",
    send: "Send message", sending: "Sending…", sent: "Message received.", invalid: "Check your name, email, and message.",
    rate: "Too many messages. Please try again later.", unavailable: "Couldn’t send your message. Please try again.",
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state === "sending") return
    const form = event.currentTarget
    const fields = new FormData(form)
    contactId.current ??= crypto.randomUUID()
    setState("sending"); setError("")
    try {
      const r = await fetch("/api/contact", {method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...Object.fromEntries(fields), id:contactId.current})})
      if (!r.ok) {
        setError(r.status === 429 ? copy.rate : r.status === 400 ? copy.invalid : copy.unavailable)
        setState("idle")
        return
      }
      form.reset()
      contactId.current = null
      setState("sent")
    } catch {
      setError(copy.unavailable)
      setState("idle")
    }
  }

  return (
    <form method="post" action="/api/contact" className={styles.form} aria-label={copy.form} onSubmit={submit}>
      <div className={styles.row}>
        <label>{copy.name}<input name="name" autoComplete="name" required maxLength={90} dir="auto" /></label>
        <label>{copy.email}<input name="email" type="email" autoComplete="email" required maxLength={160} dir="ltr" /></label>
      </div>
      <label>{copy.message}<textarea name="message" rows={3} required maxLength={2500} dir="auto" /></label>
      <div className={styles.trap} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className={styles.actions}>
        <button type="submit" disabled={state === "sending"}>{state === "sending" ? copy.sending : copy.send}<ArrowUpRight size={16} aria-hidden /></button>
        {state === "sent" && <p role="status">{copy.sent}</p>}
        {error && <p className={styles.error} role="alert">{error}</p>}
      </div>
    </form>
  )
}
