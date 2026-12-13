"use client";

import { useToolLocale, latinDigits } from "../_components/tool-locale";
import { useState } from "react";
import { arithmetic } from "../_components/tool-logic";
import { Field, ToolInput } from "../_components/tool-fields";
import styles from "../tools.module.css";

const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "⌫", "+"];

export default function Calculator() {
  const { t, errorText } = useToolLocale();
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  function change(next: string) { setInput(next); setError(""); }

  return (
    <form className={styles.calculator} onSubmit={event => {
      event.preventDefault();
      try { change(String(Number(arithmetic(latinDigits(input)).toPrecision(15)))); }
      catch (cause) { setError((cause as Error).message); }
    }}>
      <Field label={t("Expression", "عبارت ریاضی")} hint={t("Type an expression or use the keypad.", "عبارتی بنویسید یا از صفحه‌کلید استفاده کنید.")}>
        <ToolInput dir="ltr" value={input} maxLength={160} autoComplete="off" spellCheck={false} onChange={event => change(event.target.value)} />
      </Field>
      <div className={styles.keypad}>
        {keys.map(key => (
          <button type="button" className={styles.toolButtonAlt} key={key} aria-label={key === "⌫" ? t("Delete last digit", "حذف آخرین رقم") : undefined}
            onClick={() => change(key === "⌫" ? input.slice(0, -1) : (input + key).slice(0, 160))}>{key}</button>
        ))}
        <button type="button" className={styles.toolButtonAlt} onClick={() => change("")}>{t("Clear", "پاک‌کردن")}</button>
        <button type="submit" className={styles.toolButton} aria-label={t("Calculate", "محاسبه")}>=</button>
      </div>
      {error ? <p className={styles.toolError} role="alert">{errorText(error)}</p> : null}
    </form>
  );
}
