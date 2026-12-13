"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { CopyButton } from "../_components/tool-fields";
import styles from "../tools.module.css";

// Short proverbs instead of a remote quote feed.
const quotes = [
  "Measure twice, cut once.",
  "A journey of a thousand miles begins with a single step.",
  "The best time to plant a tree was twenty years ago. The second best time is now.",
  "Make hay while the sun shines.",
  "The early bird catches the worm.",
  "Smooth seas do not make skillful sailors.",
  "Slow and steady wins the race.",
  "Necessity is the mother of invention.",
  "Well done is better than well said.",
  "A little patience goes a long way.",
];

const quotesFa = ["دو بار اندازه بگیر، یک بار ببر.", "سفر هزار کیلومتری با یک قدم آغاز می‌شود.", "بهترین زمان کاشتن درخت بیست سال پیش بود؛ دومین زمانِ خوب همین حالاست.", "تا آفتاب هست، علف را خشک کن.", "سحرخیز باش تا کامروا شوی.", "دریای آرام، ملوان ماهر نمی‌سازد.", "رهرو آن است که آهسته و پیوسته رود.", "نیاز مادر اختراع است.", "کردار خوب از گفتار خوب بهتر است.", "اندکی صبر، راهی طولانی می‌گشاید."];

export default function QuoteGenerator() {
  const { t, fa } = useToolLocale();
  const [index, setIndex] = useState(0);
  return (
    <section className={styles.toolForm} aria-label={t("Quote generator", "سازندهٔ نقل‌قول")}>
      <blockquote className={styles.toolOutput} aria-live="polite"><p>{fa ? "«" : "“"}{(fa ? quotesFa : quotes)[index]}{fa ? "»" : "”"}</p></blockquote>
      <div className={styles.toolRow}>
        <button className={styles.toolButton} type="button" onClick={() => setIndex(i => (i + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length)}>{t("New quote", "نقل‌قول تازه")}</button>
        <CopyButton label={t("Copy quote", "کپی نقل‌قول")} value={(fa ? quotesFa : quotes)[index]} />
      </div>
    </section>
  );
}
