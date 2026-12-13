"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useDeferredValue, useMemo, useState } from "react";
import { CopyButton, Field, ToolTextarea } from "../_components/tool-fields";
import { measureText } from "../_components/tool-logic";
import styles from "../tools.module.css";

export function TextStatsTool() {
  const { t, fa, n } = useToolLocale();
  const [input, setInput] = useState("");
  const measuredText = useDeferredValue(input);
  const isUpdating = measuredText !== input;
  const stats = useMemo(() => measureText(measuredText), [measuredText]);
  const minutes = Math.floor(stats.readingSeconds / 60);
  const seconds = stats.readingSeconds % 60;
  const reading = fa ? `${minutes ? `${n(minutes)} دقیقه و ` : ""}${n(seconds)} ثانیه` : minutes ? `${minutes}m ${seconds}s` : `${seconds}s`;
  const results = [
    [t("Words", "کلمه‌ها"), stats.words], [t("Characters", "نویسه‌ها"), stats.characters], [t("Non-whitespace characters", "نویسه‌ها بدون فاصله"), stats.charactersNoSpace],
    [t("Lines", "خط‌ها"), stats.lines], [t("Paragraphs", "بندها"), stats.paragraphs], [t("UTF-8 bytes", "بایت UTF-8"), stats.bytes], [t("Estimated reading time", "زمان تقریبی مطالعه"), reading],
  ];

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label={t("Your text", "متن شما")} hint={t("Count by Unicode code point. The reading estimate assumes 225 words per minute.", "نویسه‌ها بر پایهٔ کدهای یونیکد شمرده می‌شوند. سرعت مطالعه در تخمین، ۲۲۵ کلمه در دقیقه است.")}>
          <ToolTextarea value={input} maxLength={25000} dir="auto" rows={10} placeholder={t("Paste or type up to 25,000 characters…", "حداکثر ۲۵٬۰۰۰ نویسه تایپ یا جای‌گذاری کنید…")}
            onChange={event => setInput(event.target.value)} />
        </Field>
        <div className={styles.toolRow}>
          <button type="button" className={styles.toolButtonAlt} disabled={!input} onClick={() => setInput("")}>{t("Clear text", "پاک‌کردن متن")}</button>
        </div>
      </div>
      <section className={styles.toolOutput} aria-busy={isUpdating} aria-label={t("Text statistics", "آمار متن")}>
        <div className={styles.outputHead}><h2>{t("Text statistics", "آمار متن")}</h2></div>
        <dl className={styles.metrics}>
          {results.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{typeof value === "number" ? n(value) : value}</dd></div>)}
        </dl>
        <CopyButton label={t("Copy stats", "کپی آمار")} value={input && !isUpdating ? results.map(([label, value]) => `${label}: ${value}`).join("\n") : ""} />
      </section>
    </div>
  );
}
