"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { CopyButton, Field, ToolInput } from "../_components/tool-fields";
import styles from "../tools.module.css";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const symbols = "!@#$%^&*()_+-=";
const numbers = "0123456789";

function randomInteger(cap: number) {
  const sample = new Uint32Array(1);
  const max = Math.floor(0x100000000 / cap) * cap;
  do window.crypto.getRandomValues(sample); while (sample[0] >= max);
  return sample[0] % cap;
}

export default function PasswordGenerator() {
  const { t } = useToolLocale();
  const [password, setPassword] = useState("");
  const [length, setLength] = useState("16");
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [error, setError] = useState("");

  function generate() {
    const size = Number(length);
    if (!Number.isInteger(size) || size < 8 || size > 100) {
      setError(t("Choose a whole number from 8 to 100.", "یک عدد صحیح بین ۸ تا ۱۰۰ انتخاب کنید."));
      return;
    }
    setError("");
    try {
      const sets = [letters, ...(includeSymbols ? [symbols] : []), ...(includeNumbers ? [numbers] : [])];
      const all = sets.join("");
      const output = sets.map(set => set[randomInteger(set.length)]);
      while (output.length < size) output.push(all[randomInteger(all.length)]);
      for (let i = output.length - 1; i > 0; i--) {
        const j = randomInteger(i + 1);
        [output[i], output[j]] = [output[j], output[i]];
      }
      setPassword(output.join(""));
    } catch {
      setError(t("Secure randomness is not available in this browser.", "تولید تصادفیِ امن در این مرورگر دردسترس نیست."));
    }
  }

  return (
    <div className={styles.toolGrid}>
      <form className={styles.toolForm} onSubmit={event => { event.preventDefault(); generate(); }}>
        <Field label={t("Password length", "طول رمز عبور")}>
          <ToolInput type="number" min="8" max="100" required value={length} onChange={event => setLength(event.target.value)} />
        </Field>
        <label className={styles.inlineLabel}><input type="checkbox" checked={includeSymbols} onChange={event => setIncludeSymbols(event.target.checked)} /> {t("Include symbols", "استفاده از نمادها")}</label>
        <label className={styles.inlineLabel}><input type="checkbox" checked={includeNumbers} onChange={event => setIncludeNumbers(event.target.checked)} /> {t("Include numbers", "استفاده از عددها")}</label>
        <div className={styles.toolRow}><button className={styles.toolButton} type="submit">{t("Generate password", "ساخت رمز عبور")}</button></div>
        {error ? <p className={styles.toolError} role="alert">{error}</p> : null}
      </form>
      <section className={styles.toolOutput} aria-label={t("Generated password", "رمز عبور ساخته‌شده")}>
        <div className={styles.outputHead}><h2>{t("Generated password", "رمز عبور ساخته‌شده")}</h2></div>
        <Field label={t("Password", "رمز عبور")}><ToolInput dir="ltr" value={password} readOnly placeholder={t("Generate a password to begin.", "ابتدا یک رمز عبور بسازید.")} spellCheck={false} autoComplete="off" /></Field>
        <CopyButton label={t("Copy password", "کپی رمز عبور")} value={password} />
        <p className={styles.toolHint}>{t("Generated on your device using cryptographically strong randomness. This tool does not save your password.", "رمز روی دستگاه شما و با روش تصادفیِ امن ساخته می‌شود. ابزار رمز عبور را ذخیره نمی‌کند.")}</p>
      </section>
    </div>
  );
}
