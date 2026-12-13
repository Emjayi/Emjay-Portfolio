"use client";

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

export default function QuoteGenerator() {
  const [index, setIndex] = useState(0);
  return (
    <section className={styles.toolForm} aria-label="Quote generator">
      <blockquote className={styles.toolOutput} aria-live="polite"><p>“{quotes[index]}”</p></blockquote>
      <div className={styles.toolRow}>
        <button className={styles.toolButton} type="button" onClick={() => setIndex(i => (i + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length)}>New quote</button>
        <CopyButton label="Copy quote" value={quotes[index]} />
      </div>
    </section>
  );
}
