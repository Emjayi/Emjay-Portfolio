"use client"

import { other_projects } from "@/content/data"
import { ArrowDown, ArrowLeft, ArrowUpRight, Github } from "lucide-react"
import Link from "next/link"
import type { ReactNode } from "react"
import { usePathname } from "next/navigation"
import { useLocale } from "@/app/components/locale-provider"
import { barePath, localPath } from "@/lib/locale"
import { LanguageSwitcher } from "@/app/components/language-switcher"
import styles from "./experiments.module.css"

const names: Record<string, [string, string]> = {
  "anime-character": ["Retro Anime Cards", "کارت‌های رتروی انیمه"],
  "color-palette": ["Color Palette Builder", "سازندهٔ پالت رنگ"],
  "crypto-tracker": ["Crypto Tracker", "ردیاب رمزارز"],
  "habit-tracker": ["Habit Tracker", "پیگیری عادت‌ها"],
  "music-player": ["SoundCloud Player", "پخش‌کنندهٔ ساوندکلاود"],
  "todo-list": ["Todo List", "فهرست کارها"],
  weather: ["Weather", "وضعیت هوا"],
}

export default function Layout({ children }: { children: ReactNode }) {
  const path = barePath(usePathname() ?? "")
  const locale = useLocale()
  const fa = locale === "fa"
  const title = names[path.split("/").filter(Boolean).at(-1) ?? ""]?.[fa ? 1 : 0]
  const source = other_projects.find(({ link }) => link === path)?.git_link

  return (
    <div className={styles.shell}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <Link href={localPath("/", locale)} className={styles.brand} prefetch={false}
            aria-label={fa ? "محمدجواد سپاهی، صفحهٔ اصلی" : "Emjay Sepahi homepage"} dir="ltr">
            <span className={styles.brandDot} aria-hidden="true" />
            <span>EMJAY</span>
          </Link>
          <nav className={styles.links} aria-label={fa ? "ناوبری" : "Site navigation"}>
            <Link href={localPath("/projects", locale)} prefetch={false}>
              <ArrowLeft size={15} className={styles.back} aria-hidden="true" />
              {fa ? "پروژه‌ها" : "Projects"}
            </Link>
            <Link href={localPath("/tools", locale)} prefetch={false}>{fa ? "ابزارها" : "Tools"}</Link>
            <LanguageSwitcher />
          </nav>
        </header>
        <section className={styles.intro} aria-labelledby="experiment-title">
          <div className={styles.kicker}><span />{fa ? "آزمایشگاه تعاملی" : "INTERACTIVE LAB"}</div>
          <h1 id="experiment-title">{title ?? (fa ? "آزمایش‌ها" : "Experiments")}</h1>
          <div className={styles.actions}>
            <a href="#experiment-preview"><ArrowDown size={16} aria-hidden="true" />{fa ? "امتحان کنید" : "Try it"}</a>
            {source && <a href={source} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" />{fa ? "کد منبع" : "Source code"}<ArrowUpRight size={14} aria-hidden="true" />
            </a>}
          </div>
        </section>
        <div id="experiment-preview" className={styles.surface}>
          {children}
        </div>
        <footer className={styles.footer}>
          <Link href={localPath("/", locale)} prefetch={false} aria-label={fa ? "بازگشت به خانه" : "Back home"}>
            <span className={styles.brandDot} aria-hidden="true" />{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}
          </Link>
          <Link href={localPath("/projects", locale)} prefetch={false}>
            {fa ? "همهٔ پروژه‌ها" : "All projects"}<ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  )
}
