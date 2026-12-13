"use client";

import { ArrowUpRight, Fingerprint, Search, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { localPath } from "@/lib/locale";
import { useToolLocale } from "./tool-locale";
import { groupCopy, searchText, toolCopy, toolGroups, toolList } from "./tools-data";
import styles from "../tools.module.css";

const categories = ["All tools", ...toolGroups] as const;

export function ToolsCatalog() {
  const { locale, t, n } = useToolLocale();
  const [category, setCategory] = useState<(typeof categories)[number]>("All tools");
  const [query, setQuery] = useState("");
  const words = searchText(query).trim().split(/\s+/).filter(Boolean);
  const matching = toolList.filter(tool => {
    if (category !== "All tools" && tool.group !== category) return false;
    const copy = toolCopy(tool, locale);
    const haystack = searchText(`${tool.title} ${tool.description} ${tool.group} ${tool.keywords ?? ""} ${copy.title} ${copy.description} ${copy.keywords} ${groupCopy(tool.group, locale)}`);
    return words.every(word => haystack.includes(word));
  });
  return (
    <>
      <section className={styles.hero} aria-labelledby="tools-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}><span className={styles.dot} /> {t("The toolbox", "جعبه‌ابزار")}</span>
          <h1 id="tools-title">{t("Small tools.", "ابزارهای کوچک.")}<br /> <em>{t("Less friction.", "کارهای ساده‌تر.")}</em></h1>
          <p>{t("Search for a developer utility, design helper, or everyday tool. Free to use, no sign-up.", "ابزارهای توسعه، طراحی و کارهای روزمره را پیدا کنید. همه رایگان و بدون ثبت‌نام‌اند.")}</p>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.artLabels}><span>{t("EMJAY / LAB", "امجِی / آزمایشگاه")}</span><span dir="ltr">01 — {String(toolList.length).padStart(2, "0")}</span></div>
          <svg className={styles.artGlyph} width="360" height="190" viewBox="0 0 360 190" fill="none" aria-hidden="true">
            <path d="M27 145h306M27 95h306M27 45h306M60 18v152m60-152v152m60-152v152m60-152v152m60-152v152" stroke="currentColor" opacity=".15"/>
            <rect x="112" y="28" width="136" height="136" rx="36" fill="currentColor" opacity=".065" />
            <rect x="112" y="28" width="136" height="136" rx="36" stroke="currentColor" opacity=".38" strokeDasharray="3 5"/>
            <path d="M149 74h62m-62 22h62m-62 22h38" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <circle cx="211" cy="118" r="5" fill="#ef6c3d"/>
            <circle cx="60" cy="45" r="4" fill="currentColor" opacity=".5"/>
            <circle cx="300" cy="145" r="4" fill="currentColor" opacity=".5"/>
          </svg>
          <div className={styles.artLabels}><span>{t("QUICK UTILITIES", "ابزارهای سریع")}</span><span>{t("NO ACCOUNT NEEDED", "بدون نیاز به حساب")}</span></div>
        </div>
      </section>
      <section className={styles.directory} aria-labelledby="directory-title">
        <div className={styles.directoryHead}>
          <h2 id="directory-title">{t("Browse tools", "مرور ابزارها")}</h2>
          <div className={styles.search}>
            <Search size={17} aria-hidden />
            <label htmlFor="tool-search" className={styles.visuallyHidden}>{t("Search tools", "جست‌وجوی ابزارها")}</label>
            <input id="tool-search" type="search" dir="auto" placeholder={t("Search tools…", "جست‌وجوی ابزارها…")} value={query}
              autoComplete="off" onChange={event => setQuery(event.target.value)} />
            {query ? <button type="button" aria-label={t("Clear search", "پاک‌کردن جست‌وجو")} onClick={() => setQuery("")}><X size={16} aria-hidden /></button> : null}
          </div>
        </div>
        <div className={styles.filterBar}>
          <div className={styles.filters} role="group" aria-label={t("Filter by category", "فیلتر بر اساس دسته")}>
            {categories.map(value => (
              <button type="button" key={value} aria-pressed={category === value}
                onClick={() => setCategory(value)}>{value === "All tools" ? t("All tools", "همهٔ ابزارها") : groupCopy(value, locale)}</button>
            ))}
          </div>
          <p className={styles.count} role="status">{n(matching.length)} {t(matching.length === 1 ? "tool" : "tools", "ابزار")}</p>
        </div>
        {matching.length ? (
          <div className={styles.grid}>
            {matching.map(tool => (
              <Link key={tool.id} prefetch={false} href={localPath(`/tools/${tool.id}`, locale)} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cardIcon}><tool.icon size={21} strokeWidth={1.7} aria-hidden /></span>
                  {tool.featured ? <span className={styles.featured}>{t("New", "جدید")}</span> : null}
                  <ArrowUpRight className={styles.cardArrow} size={18} aria-hidden />
                </div>
                <div>
                  <span className={styles.cardCategory}>{groupCopy(tool.group, locale)}</span>
                  <h3>{toolCopy(tool, locale).title}</h3>
                  <p>{toolCopy(tool, locale).description}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Search size={24} aria-hidden />
            <h3>{t("No tools match", "ابزاری پیدا نشد")}</h3>
            <p>{t("Try a different search or show every category.", "عبارت دیگری جست‌وجو کنید یا همهٔ دسته‌ها را ببینید.")}</p>
            <button type="button" onClick={() => { setCategory("All tools"); setQuery(""); }}>{t("Reset filters", "پاک‌کردن فیلترها")}</button>
          </div>
        )}
        <p className={styles.directoryNote}><Fingerprint size={17} aria-hidden /> {t("New timestamp, URL, and text tools run entirely in your browser.", "مبدل زمان، سازندهٔ لینک و ابزار آمار متن کاملاً داخل مرورگر کار می‌کنند.")}</p>
      </section>
    </>
  );
}
