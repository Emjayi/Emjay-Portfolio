"use client";

import { useMemo, useState } from "react";
import { CopyButton, Field, ToolTextarea } from "../_components/tool-fields";
import { measureText } from "../_components/tool-logic";
import styles from "../tools.module.css";

export function TextStatsTool() {
  const [input, setInput] = useState("");
  const stats = useMemo(() => measureText(input), [input]);
  const minutes = Math.floor(stats.readingSeconds / 60);
  const seconds = stats.readingSeconds % 60;
  const reading = minutes ? `${minutes}m ${seconds}s` : `${seconds}s`;
  const results = [
    ["Words", stats.words], ["Characters", stats.characters], ["Non-whitespace characters", stats.charactersNoSpace],
    ["Lines", stats.lines], ["Paragraphs", stats.paragraphs], ["UTF-8 bytes", stats.bytes], ["Estimated reading time", reading],
  ];

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label="Your text" hint="Count by Unicode code point. The reading estimate assumes 225 words per minute.">
          <ToolTextarea value={input} maxLength={25000} dir="auto" rows={10} placeholder="Paste or type up to 25,000 characters…"
            onChange={event => setInput(event.target.value)} />
        </Field>
        <div className={styles.toolRow}>
          <button type="button" className={styles.toolButtonAlt} disabled={!input} onClick={() => setInput("")}>Clear text</button>
        </div>
      </div>
      <section className={styles.toolOutput} aria-label="Text statistics">
        <div className={styles.outputHead}><h2>Text statistics</h2></div>
        <dl className={styles.metrics}>
          {results.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <CopyButton label="Copy stats" value={input ? results.map(([label, value]) => `${label}: ${value}`).join("\n") : ""} />
      </section>
    </div>
  );
}
