"use client";

import { ArrowDownRight, ArrowLeft, ArrowRight, Moon, Sun } from "lucide-react";
import { ThemeProvider, useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getTool, toolList } from "./tools-data";
import styles from "../tools.module.css";

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button type="button" className={styles.theme} disabled={!mounted}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={17} aria-hidden />}
    </button>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const slug = usePathname()?.split("/")[2];
  const tool = getTool(slug);
  const related = tool ? toolList.filter(item => item.group === tool.group && item.id !== tool.id).slice(0, 3) : [];
  return (
    <div className={styles.shell} id="home">
      <a className={styles.skip} href="#tools-main">Skip to tools</a>
      <div className={styles.wrap}>
        <header className={styles.topbar}>
          <Link href="/" className={styles.brand} aria-label="Emjay Sepahi, portfolio home">
            <span className={styles.mark} aria-hidden><i /><i /><i /></span>
            <span>EMJAY SEPAHI<span className={styles.slash} aria-hidden> / </span><span className={styles.brandSuffix}>TOOLBOX</span></span>
          </Link>
          <div className={styles.topRight}>
            <Link href="/" className={styles.backHome}>Portfolio <ArrowDownRight size={15} aria-hidden /></Link>
            <ThemeButton />
          </div>
        </header>
        <main id="tools-main" className={styles.main}>
          {tool ? (
            <>
              <Link href="/tools" className={styles.back}><ArrowLeft size={16} aria-hidden /> All tools</Link>
              <header className={styles.detailHeading}>
                <span className={styles.eyebrow}><span className={styles.dot} /> {tool.group}</span>
                <h1>{tool.title}</h1>
                <p>{tool.description}</p>
                {tool.live ? <span className={styles.toolNote}>Uses a live rate provider</span> : null}
              </header>
              <section aria-label={`${tool.title} workspace`} className={styles.workspace}>
                {children}
              </section>
              {related.length ? (
                <aside className={styles.related} aria-label="Related tools">
                  <h2>Also in {tool.group.toLowerCase()}</h2>
                  <div className={styles.relatedGrid}>
                    {related.map(next => (
                      <Link key={next.id} href={`/tools/${next.id}`} className={styles.relatedLink}>
                        <next.icon size={16} aria-hidden />
                        <span>{next.title}</span>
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
          <span><span className={styles.dot} /> Toolbox by Emjay Sepahi</span>
          <Link href="/">Back to the portfolio <ArrowRight size={15} aria-hidden /></Link>
        </footer>
      </div>
    </div>
  );
}
export function ToolsShell({ children }: { children: ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange><Shell>{children}</Shell></ThemeProvider>;
}
