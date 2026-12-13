"use client";

import { useToolLocale, latinDigits } from "../_components/tool-locale";
import { useState } from "react";
import { CopyButton, Field, ToolInput, ToolSelect } from "../_components/tool-fields";
import { readTimestamp, type DateMode } from "../_components/tool-logic";
import styles from "../tools.module.css";

export function TimestampTool() {
  const { t, fa, errorText } = useToolLocale();
  const [value, setValue] = useState("");
  const [mode, setMode] = useState<DateMode>("auto");
  const [result, setResult] = useState<Date>();
  const [error, setError] = useState("");

  function convert(text: string, type: DateMode) {
    setError("");
    setResult(undefined);
    if (!text.trim()) return;
    try { setResult(readTimestamp(latinDigits(text), type)); }
    catch (cause) { setError((cause as Error).message); }
  }

  const fields = result ? [
    [t("Unix seconds", "ثانیهٔ یونیکس"), String(result.getTime() / 1000)],
    [t("Unix milliseconds", "میلی‌ثانیهٔ یونیکس"), String(result.getTime())],
    ["UTC / ISO 8601", result.toISOString()],
    [t("Local time", "زمان محلی"), result.toLocaleString(fa ? "fa-IR" : undefined, { dateStyle: "long", timeStyle: "long" })],
  ] : [];

  return (
    <div className={styles.toolGrid}>
      <form className={styles.toolForm} onSubmit={event => { event.preventDefault(); convert(value, mode); }}>
        <Field label={t("Input type", "نوع ورودی")} hint={t("Auto detects long numeric inputs as milliseconds. Choose a unit manually for small millisecond values.", "تشخیص خودکار، عددهای بلند را میلی‌ثانیه در نظر می‌گیرد. برای مقادیر کوچکِ میلی‌ثانیه، واحد را خودتان انتخاب کنید.")}>
          <ToolSelect value={mode} onChange={event => { const next = event.target.value as DateMode; setMode(next); convert(value, next); }}>
            <option value="auto">{t("Auto-detect", "تشخیص خودکار")}</option>
            <option value="seconds">{t("Unix seconds", "ثانیهٔ یونیکس")}</option>
            <option value="milliseconds">{t("Unix milliseconds", "میلی‌ثانیهٔ یونیکس")}</option>
            <option value="iso">{t("ISO date / time", "تاریخ یا زمان ISO")}</option>
          </ToolSelect>
        </Field>
        <Field label={t("Timestamp or ISO date", "زمان یونیکس یا تاریخ ISO")} hint={t("An ISO date without a time zone is interpreted as UTC.", "تاریخ ISO بدون منطقهٔ زمانی بر پایهٔ UTC خوانده می‌شود.")}>
          <ToolInput dir="ltr" value={value} maxLength={100} placeholder="1767225600" autoComplete="off"
            onChange={event => { setValue(event.target.value); setError(""); setResult(undefined); }} />
        </Field>
        <div className={styles.toolRow}>
          <button type="submit" className={styles.toolButton} disabled={!value.trim()}>{t("Convert", "تبدیل")}</button>
          <button type="button" className={styles.toolButtonAlt} onClick={() => {
            const now = new Date().toISOString();
            setMode("iso"); setValue(now); convert(now, "iso");
          }}>{t("Use current time", "استفاده از زمان کنونی")}</button>
        </div>
        {error ? <p className={styles.toolError} role="alert">{errorText(error)}</p> : null}
      </form>
      <section className={styles.toolOutput} aria-label={t("Conversion result", "نتیجهٔ تبدیل")}>
        <div className={styles.outputHead}><h2>{t("Conversion result", "نتیجهٔ تبدیل")}</h2></div>
        {fields.length ? (
          <>
            <dl className={styles.outputList} aria-live="polite">
              {fields.map(([label, item], index) => <div key={label}><dt>{label}</dt><dd dir={index === 3 && fa ? "rtl" : "ltr"}>{item}</dd></div>)}
            </dl>
            <CopyButton label={t("Copy results", "کپی نتایج")} value={fields.map(([label, item]) => `${label}: ${item}`).join("\n")} />
          </>
        ) : <p className={styles.toolHint}>{t("Your converted date will appear here.", "تاریخ تبدیل‌شده اینجا نمایش داده می‌شود.")}</p>}
      </section>
    </div>
  );
}
