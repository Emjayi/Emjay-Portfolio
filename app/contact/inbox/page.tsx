import type { Metadata } from "next"
import { cookies } from "next/headers"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { database, hasInboxSession, inboxCookie, type ContactMessage } from "@/lib/portfolio-inbox"
import { InboxControl, InboxLogin } from "./inbox-actions"
import styles from "./inbox.module.css"

export const dynamic = "force-dynamic"
export const metadata: Metadata = {
  title: "Private contact inbox",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
}
const formatDate = new Intl.DateTimeFormat("en", {dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tehran"})

export default async function Inbox({searchParams}: {searchParams: {status?: string}}) {
  const allowed = hasInboxSession(cookies().get(inboxCookie)?.value)
  let messages: ContactMessage[] = []
  let failed = false
  if (allowed) {
    try {
      messages = await database()`SELECT id, name, email, message, created_at, notified_at FROM portfolio_contact ORDER BY created_at DESC LIMIT 75` as ContactMessage[]
    } catch { failed = true }
  }
  return <PortfolioPage section="inbox" locale="en">
    <main className={styles.inbox} dir="ltr" lang="en">
      <header>
        <div><p>Private dashboard</p><h1 data-page-title>Contact inbox</h1></div>
        {allowed && <InboxControl />}
      </header>
      {!allowed ? <>{searchParams.status === "code" && <p role="alert">That code is invalid or expired.</p>}{searchParams.status === "rate" && <p role="alert">Too many attempts. Try again in a few minutes.</p>}<InboxLogin /></> : failed ? <p role="alert">Messages are temporarily unavailable. Reload to retry.</p> :
        !messages.length ? <p>No messages yet.</p> : <>
          <p>Showing your {messages.length} most recent {messages.length === 1 ? "message" : "messages"}.</p>
          <div className={styles.messages}>
            {messages.map(item => <article key={item.id}>
              <div className={styles.messageHeader}>
                <div><h2 dir="auto">{item.name}</h2><a href={"mailto:" + encodeURIComponent(item.email)}>{item.email}</a></div>
                <time dateTime={new Date(item.created_at).toISOString()}>{formatDate.format(new Date(item.created_at))} Tehran</time>
              </div>
              <p className={styles.body} dir="auto">{item.message}</p>
              <div className={styles.delivery}>
                <span>{item.notified_at ? "Email accepted" : "Email not confirmed"}</span>
                {!item.notified_at && <InboxControl retry={item.id} />}
              </div>
            </article>)}
          </div>
        </>}
    </main>
  </PortfolioPage>
}
