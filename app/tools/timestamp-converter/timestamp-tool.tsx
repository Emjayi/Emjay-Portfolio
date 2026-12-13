"use client";

import { useState } from "react";
import { CopyButton, Field, ToolInput, ToolSelect } from "../_components/tool-fields";
import { readTimestamp, type DateMode } from "../_components/tool-logic";
import styles from "../tools.module.css";

export function TimestampTool() {
  const [value, setValue] = useState("");
  const [mode, setMode] = useState<DateMode>("auto");
  const [result, setResult] = useState<Date>();
  const [error, setError] = useState("");

  function convert(text: string, type: DateMode) {
    setError("");
    setResult(undefined);
    if (!text.trim()) return;
    try { setResult(readTimestamp(text, type)); }
    catch (cause) { setError((cause as Error).message); }
  }

  const fields = result ? [
    ["Unix seconds", String(result.getTime() / 1000)],
    ["Unix milliseconds", String(result.getTime())],
    ["UTC / ISO 8601", result.toISOString()],
    ["Local time", result.toLocaleString(undefined, { dateStyle: "long", timeStyle: "long" })],
  ] : [];

  return (
    <div className={styles.toolGrid}>
      <form className={styles.toolForm} onSubmit={event => { event.preventDefault(); convert(value, mode); }}>
        <Field label="Input type" hint="Auto detects long numeric inputs as milliseconds. Choose a unit manually for small millisecond values.">
          <ToolSelect value={mode} onChange={event => { const next = event.target.value as DateMode; setMode(next); convert(value, next); }}>
            <option value="auto">Auto-detect</option>
            <option value="seconds">Unix seconds</option>
            <option value="milliseconds">Unix milliseconds</option>
            <option value="iso">ISO date / time</option>
          </ToolSelect>
        </Field>
        <Field label="Timestamp or ISO date" hint="An ISO date without a time zone is interpreted as UTC.">
          <ToolInput value={value} maxLength={100} placeholder="1767225600" autoComplete="off"
            onChange={event => { setValue(event.target.value); setError(""); setResult(undefined); }} />
        </Field>
        <div className={styles.toolRow}>
          <button type="submit" className={styles.toolButton} disabled={!value.trim()}>Convert</button>
          <button type="button" className={styles.toolButtonAlt} onClick={() => {
            const now = new Date().toISOString();
            setMode("iso"); setValue(now); convert(now, "iso");
          }}>Use current time</button>
        </div>
        {error ? <p className={styles.toolError} role="alert">{error}</p> : null}
      </form>
      <section className={styles.toolOutput} aria-label="Conversion result">
        <div className={styles.outputHead}><h2>Conversion result</h2></div>
        {fields.length ? (
          <>
            <dl className={styles.outputList} aria-live="polite">
              {fields.map(([label, item]) => <div key={label}><dt>{label}</dt><dd>{item}</dd></div>)}
            </dl>
            <CopyButton label="Copy results" value={fields.map(([label, item]) => `${label}: ${item}`).join("\n")} />
          </>
        ) : <p className={styles.toolHint}>Your converted date will appear here.</p>}
      </section>
    </div>
  );
}
