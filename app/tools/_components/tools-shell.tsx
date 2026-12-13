"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { LanguageSwitcher } from "@/app/components/language-switcher";
import { localPath } from "@/lib/locale";
import { getTool, groupCopy, toolCopy, toolList } from "./tools-data";
import { useToolLocale } from "./tool-locale";
import styles from "../tools.module.css";

export function ToolsShell({ children }: { children: ReactNode }) {
  const { locale, fa, t } = useToolLocale();
  const segments = usePathname().split("/").filter(Boolean);
  const slug = segments[segments.indexOf("tools") + 1];
  const tool = getTool(slug);
  const copy = tool && toolCopy(tool, locale);
  const group = tool && groupCopy(tool.group, locale);
  const related = tool ? toolList.filter(item => item.group === tool.group && item.id !== tool.id).slice(0, 3) : [];
  const home = localPath("/", locale);
  return (
    <div className={styles.shell} id="home" dir={fa ? "rtl" : "ltr"} lang={locale}>
      <a className={styles.skip} href="#tools-main">{t("Skip to tools", "رفتن به ابزارها")}</a>
      <div className={styles.wrap}>
        <header className={styles.topbar}>
          <Link prefetch={false} href={home} className={styles.brand} aria-label={t("Emjay Sepahi, portfolio home", "محمدجواد سپاهی، خانهٔ نمونه‌کارها")}>
            <span className={styles.mark} aria-hidden><i /><i /><i /></span>
            <span>{t("EMJAY SEPAHI", "محمدجواد سپاهی")}<span className={styles.slash} aria-hidden> / </span><span className={styles.brandSuffix}>{t("TOOLBOX", "جعبه‌ابزار")}</span></span>
          </Link>
          <div className={styles.topRight}>
            <Link prefetch={false} href={home} className={styles.backHome}>{t("Portfolio", "نمونه‌کارها")} <ArrowDownRight size={15} aria-hidden /></Link>
            <LanguageSwitcher />
          </div>
        </header>
        <main id="tools-main" className={styles.main}>
          {tool && copy && group ? (
            <>
              <Link prefetch={false} href={localPath("/tools", locale)} className={styles.back}><ArrowLeft size={16} aria-hidden /> {t("All tools", "همهٔ ابزارها")}</Link>
              <header className={styles.detailHeading}>
                <span className={styles.eyebrow}><span className={styles.dot} /> {group}</span>
                <h1>{copy.title}</h1>
                <p>{copy.description}</p>
                {tool.live ? <span className={styles.toolNote}>{t("Uses a live rate provider", "با نرخ لحظه‌ای از سرویس بیرونی")}</span> : null}
              </header>
              <section aria-label={t(`${copy.title} workspace`, `فضای کار ${copy.title}`)} className={styles.workspace}>
                {children}
              </section>
              {related.length ? (
                <aside className={styles.related} aria-label={t("Related tools", "ابزارهای مرتبط")}>
                  <h2>{t(`Also in ${group.toLowerCase()}`, `دیگر ابزارهای ${group}`)}</h2>
                  <div className={styles.relatedGrid}>
                    {related.map(next => (
                      <Link prefetch={false} key={next.id} href={localPath(`/tools/${next.id}`, locale)} className={styles.relatedLink}>
                        <next.icon size={16} aria-hidden />
                        <span>{toolCopy(next, locale).title}</span>
                        <ArrowRight size={15} aria-hidden className={styles.relatedArrow} />
                      </Link>
                    ))}
                  </div>
                </aside>
              ) : null}
            </>
          ) : children}
        </main>
        <footer className={styles.footer}>
          <span><span className={styles.dot} /> {t("Toolbox by Emjay Sepahi", "جعبه‌ابزار محمدجواد سپاهی")}</span>
          <Link prefetch={false} href={home}>{t("Back to the portfolio", "بازگشت به نمونه‌کارها")} <ArrowRight size={15} aria-hidden /></Link>
        </footer>
      </div>
    </div>
  );
}
