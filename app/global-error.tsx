"use client"

import "./page-title.css"
import { usePathname } from "next/navigation"

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const path = usePathname() ?? ""
  const fa = path === "/fa" || path.startsWith("/fa/")
  return <html lang={fa ? "fa" : "en"} dir={fa ? "rtl" : "ltr"} className="dark">
    <body style={{ margin: 0, colorScheme: "dark", background: "#080709", color: "#f6f2f4", fontFamily: "system-ui,sans-serif" }}>
      <main style={{
        minHeight: "100svh", display: "grid", placeItems: "center", paddingInline: 24,
        background: "radial-gradient(ellipse at 50% 27%, #251923 0%, #080709 66%)",
      }}>
        <div style={{ maxWidth: 480, textAlign: "center" }}>
          <p style={{ color: "#ff9f87", fontWeight: 700, letterSpacing: ".06em" }}>EMJAY</p>
          <h1 data-page-title style={{ fontSize: "clamp(2rem,7vw,3.8rem)", lineHeight: 1.12, marginBlock: 14 }}>{fa ? "صفحه بارگذاری نشد" : "This page didn’t load"}</h1>
          <p style={{ color: "#c5bdc6", lineHeight: 1.7 }}>{fa ? "دوباره تلاش کنید یا به خانه برگردید." : "Try again or return to the homepage."}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button type="button" onClick={reset} style={{ border: 0, minHeight: 44, paddingInline: 16, borderRadius: 999, color: "#160c0a", background: "#ff9f87", font: "inherit", cursor: "pointer" }}>{fa ? "تلاش دوباره" : "Try again"}</button>
            <a href={fa ? "/fa" : "/"} style={{ display: "inline-flex", alignItems: "center", minHeight: 44, paddingInline: 16, borderRadius: 999, border: "1px solid #554950", color: "inherit", textDecoration: "none" }}>{fa ? "خانه" : "Home"}</a>
          </div>
        </div>
      </main>
    </body>
  </html>
}
