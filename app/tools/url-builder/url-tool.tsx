"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { CopyButton, Field, ToolInput, ToolTextarea } from "../_components/tool-fields";
import { makeUrl, utmFields } from "../_components/tool-logic";
import styles from "../tools.module.css";

const faUtm: Record<string, string> = { utm_source: "منبع", utm_medium: "رسانه", utm_campaign: "کمپین", utm_term: "کلیدواژه", utm_content: "محتوا", utm_id: "شناسه" };

type Parameter = { id: number; key: string; value: string };

export function UrlTool() {
  const { t, n, errorText } = useToolLocale();
  const [base, setBase] = useState("");
  const [tags, setTags] = useState<Record<string, string>>({});
  const [parameters, setParameters] = useState<Parameter[]>([]);
  const nextId = useRef(0);
  let output = "";
  let error = "";
  if (base.trim()) {
    try { output = makeUrl(base, tags, parameters); }
    catch (cause) { error = (cause as Error).message; }
  }

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label={t("Destination URL", "نشانی مقصد")}>
          <ToolInput value={base} maxLength={4096} inputMode="url" autoComplete="off" spellCheck={false}
            placeholder="https://example.com/launch" onChange={event => setBase(event.target.value)} />
        </Field>
        <div className={styles.formSplit}>
          {utmFields.map(([key, label, example]) => (
            <Field key={key} label={t(`UTM ${label.toLowerCase()}`, `${faUtm[key] ?? label} UTM`)}>
              <ToolInput value={tags[key] ?? ""} maxLength={250} autoComplete="off" placeholder={example}
                onChange={event => setTags({ ...tags, [key]: event.target.value })} />
            </Field>
          ))}
        </div>
        {parameters.map((item, index) => (
          <div className={styles.paramRow} key={item.id}>
            <Field label={t(`Parameter ${index + 1} name`, `نام پارامتر ${n(index + 1)}`)}>
              <ToolInput value={item.key} maxLength={250} onChange={event => setParameters(parameters.map(row => row.id === item.id ? { ...row, key: event.target.value } : row))} />
            </Field>
            <Field label={t(`Parameter ${index + 1} value`, `مقدار پارامتر ${n(index + 1)}`)}>
              <ToolInput value={item.value} maxLength={1000} onChange={event => setParameters(parameters.map(row => row.id === item.id ? { ...row, value: event.target.value } : row))} />
            </Field>
            <button type="button" className={styles.toolButtonAlt} aria-label={t(`Remove parameter ${index + 1}`, `حذف پارامتر ${n(index + 1)}`)}
              onClick={() => setParameters(parameters.filter(row => row.id !== item.id))}><X size={15} aria-hidden /></button>
          </div>
        ))}
        <div className={styles.toolRow}>
          <button type="button" className={styles.toolButtonAlt} disabled={parameters.length >= 20}
            onClick={() => setParameters([...parameters, { id: nextId.current++, key: "", value: "" }])}><Plus size={15} aria-hidden /> {t("Add parameter", "افزودن پارامتر")}</button>
          <button type="button" className={styles.toolButtonAlt}
            onClick={() => { setBase(""); setTags({}); setParameters([]); }}
            disabled={!base && !Object.values(tags).some(Boolean) && !parameters.length}>{t("Clear", "پاک‌کردن")}</button>
        </div>
        {error ? <p className={styles.toolError} role="alert">{errorText(error)}</p> : null}
      </div>
      <section className={styles.toolOutput} aria-label={t("Generated URL", "نشانی ساخته‌شده")}>
        <div className={styles.outputHead}><h2>{t("Generated URL", "نشانی ساخته‌شده")}</h2></div>
        <label className={styles.toolLabel}>
          <span className={styles.visuallyHidden}>{t("URL to copy", "نشانی برای کپی")}</span>
          <ToolTextarea dir="ltr" readOnly value={output} placeholder={t("Enter a destination URL to start.", "برای شروع نشانی مقصد را وارد کنید.")} />
        </label>
        <CopyButton label={t("Copy URL", "کپی نشانی")} value={output} />
        <p className={styles.toolHint}>{t("Existing parameters and fragments stay in place. A new value replaces the matching UTM tag; custom parameters are added at the end.", "پارامترها و بخش پایانی نشانی حفظ می‌شوند. مقدار جدید جای برچسب UTM هم‌نام را می‌گیرد و پارامترهای سفارشی در انتها اضافه می‌شوند.")}</p>
      </section>
    </div>
  );
}
