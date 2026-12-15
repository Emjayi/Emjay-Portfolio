"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import styles from "./inbox.module.css"

async function action(payload: Record<string, string>) {
  const response = await fetch("/api/contact-inbox", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  if (response.ok) return
  if (response.status === 429) throw new Error("Too many tries. Wait a few minutes before trying again.")
  if (response.status === 401) throw new Error("That code is invalid or expired. Request a new one if needed.")
  throw new Error("That didn’t go through. Please try again shortly.")
}

export function InboxLogin() {
  const router = useRouter()
  const [state, setState] = useState<"idle" | "send" | "verify">("idle")
  const [code, setCode] = useState("")
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  function err(error: unknown) { setError(error instanceof Error ? error.message : "Please try again.") }

  async function requestCode() {
    setState("send"); setError("")
    try { await action({action: "code"}); setSent(true) }
    catch (error) { err(error) }
    finally { setState("idle") }
  }
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState("verify"); setError("")
    try { await action({action:"login", code}); router.refresh() }
    catch (error) { err(error) }
    finally { setState("idle") }
  }

  return <div className={styles.auth}>
    <p>This inbox is private. Request a one-time code to the site owner’s email.</p>
    <button type="button" onClick={requestCode} disabled={state !== "idle"}>{state === "send" ? "Sending…" : sent ? "Send another code" : "Email me a code"}</button>
    {sent && <p role="status">Code sent. It expires in 15 minutes.</p>}
    <form method="post" action="/api/contact-inbox" onSubmit={signIn}>
      <input name="action" value="login" type="hidden" />
      <label>Sign-in code<input type="text" autoComplete="one-time-code" autoCapitalize="none" spellCheck={false} name="code"
        required minLength={16} maxLength={16} value={code} onChange={event => setCode(event.target.value.trim())} /></label>
      <button type="submit" disabled={state !== "idle"}>{state === "verify" ? "Checking…" : "Sign in"}</button>
    </form>
    {error && <p className={styles.error} role="alert">{error}</p>}
  </div>
}

export function InboxControl({ retry }: { retry?: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  return <div>
    <button type="button" disabled={busy} onClick={async () => {
      setBusy(true); setFailed(false)
      try { await action(retry ? {action:"retry", id:retry} : {action:"logout"}); router.refresh() }
      catch { setFailed(true) }
      finally { setBusy(false) }
    }}>{busy ? "Working…" : retry ? "Retry email" : "Sign out"}</button>
    {failed && <p className={styles.error} role="alert">Try again in a moment.</p>}
  </div>
}
