import Link from "next/link"
import { LanguageSwitcher } from "./components/language-switcher"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"

export default function NotFound() {
  const locale = getLocale()
  const fa = locale === "fa"
  return <main className="grid min-h-screen place-items-center bg-[radial-gradient(ellipse_at_50%_27%,#251923_0%,#080709_66%)] px-6 text-zinc-100">
    <div className="text-center">
      <LanguageSwitcher />
      <p className="mt-8 font-mono text-orange-300" dir="ltr">404</p>
      <h1 data-page-title className="mt-2 text-4xl font-semibold">{fa ? "صفحه پیدا نشد" : "Page not found"}</h1>
      <p className="mt-4 text-zinc-400">{fa ? "این نشانی تغییر کرده یا وجود ندارد." : "This address may have moved or no longer exists."}</p>
      <Link href={localPath("/",locale)} className="mt-6 inline-flex min-h-11 items-center rounded-full border border-zinc-700 px-5">{fa ? "بازگشت به خانه" : "Back to home"}</Link>
    </div>
  </main>
}
