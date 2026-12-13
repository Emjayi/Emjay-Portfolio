"use client";

import { ArrowUpRight, Fingerprint, Search, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { toolGroups, toolList } from "./tools-data";
import styles from "../tools.module.css";

const categories = ["All tools", ...toolGroups] as const;

export function ToolsCatalog() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All tools");
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matching = toolList.filter(tool => {
    if (category !== "All tools" && tool.group !== category) return false;
    const haystack = `${tool.title} ${tool.description} ${tool.group} ${tool.keywords ?? ""}`.toLowerCase();
    return words.every(word => haystack.includes(word));
  });
  return (
    <>
      <section className={styles.hero} aria-labelledby="tools-title">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}><span className={styles.dot} /> The toolbox</span>
          <h1 id="tools-title">Small tools.<br /> <em>Less friction.</em></h1>
          <p>Search for a developer utility, design helper, or everyday tool. Free to use, no sign-up.</p>
        </div>
        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.artLabels}><span>EMJAY / LAB</span><span>01 — {String(toolList.length).padStart(2, "0")}</span></div>
          <svg className={styles.artGlyph} width="360" height="190" viewBox="0 0 360 190" fill="none" aria-hidden="true">
            <path d="M27 145h306M27 95h306M27 45h306M60 18v152m60-152v152m60-152v152m60-152v152m60-152v152" stroke="currentColor" opacity=".15"/>
            <rect x="112" y="28" width="136" height="136" rx="36" fill="currentColor" opacity=".065" />
            <rect x="112" y="28" width="136" height="136" rx="36" stroke="currentColor" opacity=".38" strokeDasharray="3 5"/>
            <path d="M149 74h62m-62 22h62m-62 22h38" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
            <circle cx="211" cy="118" r="5" fill="#ef6c3d"/>
            <circle cx="60" cy="45" r="4" fill="currentColor" opacity=".5"/>
            <circle cx="300" cy="145" r="4" fill="currentColor" opacity=".5"/>
          </svg>
          <div className={styles.artLabels}><span>QUICK UTILITIES</span><span>NO ACCOUNT NEEDED</span></div>
        </div>
      </section>
      <section className={styles.directory} aria-labelledby="directory-title">
        <div className={styles.directoryHead}>
          <h2 id="directory-title">Browse tools</h2>
          <div className={styles.search}>
            <Search size={17} aria-hidden />
            <label htmlFor="tool-search" className={styles.visuallyHidden}>Search tools</label>
            <input id="tool-search" type="search" placeholder="Search tools…" value={query}
              autoComplete="off" onChange={event => setQuery(event.target.value)} />
            {query ? <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} aria-hidden /></button> : null}
          </div>
        </div>
        <div className={styles.filterBar}>
          <div className={styles.filters} role="group" aria-label="Filter by category">
            {categories.map(value => (
              <button type="button" key={value} aria-pressed={category === value}
                onClick={() => setCategory(value)}>{value}</button>
            ))}
          </div>
          <p className={styles.count} role="status">{matching.length} {matching.length === 1 ? "tool" : "tools"}</p>
        </div>
        {matching.length ? (
          <div className={styles.grid}>
            {matching.map(tool => (
              <Link key={tool.id} prefetch={false} href={`/tools/${tool.id}`} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cardIcon}><tool.icon size={21} strokeWidth={1.7} aria-hidden /></span>
                  {tool.featured ? <span className={styles.featured}>New</span> : null}
                  <ArrowUpRight className={styles.cardArrow} size={18} aria-hidden />
                </div>
                <div>
                  <span className={styles.cardCategory}>{tool.group}</span>
                  <h3>{tool.title}</h3>
                  <p>{tool.description}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Search size={24} aria-hidden />
            <h3>No tools match</h3>
            <p>Try a different search or show every category.</p>
            <button type="button" onClick={() => { setCategory("All tools"); setQuery(""); }}>Reset filters</button>
          </div>
        )}
        <p className={styles.directoryNote}><Fingerprint size={17} aria-hidden /> New timestamp, URL, and text tools run entirely in your browser.</p>
      </section>
    </>
  );
}
