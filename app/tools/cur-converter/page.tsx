"use client";

import { useState, useEffect } from "react";
import { useToolLocale } from "../_components/tool-locale";
import { Field, ToolInput, ToolSelect } from "../_components/tool-fields";
import styles from "../tools.module.css";

const currencies = ["EUR", "GBP", "JPY", "IRR"] as const;
type Currency = (typeof currencies)[number];
type Rates = Partial<Record<Currency, number>>;
const rateSource = "https://api.exchangerate-api.com/v4/latest/USD";
type RateState = { kind: "loading" } | { kind: "error" } | { kind: "loaded"; rates: Rates };

export default function CurrencyConverter() {
  const { t } = useToolLocale();
  const [amount, setAmount] = useState("1");
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [state, setState] = useState<RateState>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      controller.abort();
      setState({ kind: "error" });
    }, 10000);
    (async () => {
      try {
        const response = await fetch(rateSource, { signal: controller.signal });
        if (!response.ok) throw new Error("Rate provider unavailable");
        const data = await response.json();
        const rates: Rates = {};
        for (const code of currencies) {
          const value = data.rates?.[code];
          if (typeof value === "number" && Number.isFinite(value) && value > 0) rates[code] = value;
        }
        if (!controller.signal.aborted) setState({ kind: "loaded", rates });
      } catch {
        if (!controller.signal.aborted) setState({ kind: "error" });
      } finally {
        clearTimeout(timeout);
      }
    })();
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  const rate = state.kind === "loaded" ? state.rates[currency] : undefined;
  const number = Number(amount);
  const converted = rate === undefined ? NaN : number * rate;

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label={t("Amount in US dollars", "مبلغ به دلار آمریکا")}>
          <ToolInput type="number" step="any" value={amount} onChange={event => setAmount(event.target.value)} />
        </Field>
        <Field label={t("Target currency", "ارز مقصد")}>
          <ToolSelect dir="ltr" value={currency} onChange={event => setCurrency(event.target.value as Currency)}>
            {currencies.map(code => <option key={code} value={code}>{code}</option>)}
          </ToolSelect>
        </Field>
      </div>
      <section className={styles.toolOutput} aria-busy={state.kind === "loading"} aria-label={t("Conversion result", "نتیجهٔ تبدیل")}>
        <div className={styles.outputHead}><h2>{t("Conversion result", "نتیجهٔ تبدیل")}</h2></div>
        {state.kind === "loading" ? (
          <p role="status" className={styles.toolHint}>{t("Loading the latest exchange rates…", "در حال دریافت آخرین نرخ ارز…")}</p>
        ) : state.kind === "error" ? (
          <>
            <p role="status" className={styles.toolError}>{t("The exchange-rate provider is unavailable.", "سرویس نرخ ارز در دسترس نیست.")}</p>
            <div className={styles.toolRow}><button type="button" className={styles.toolButtonAlt} onClick={() => {
              setState({ kind: "loading" }); setAttempt(value => value + 1);
            }}>{t("Try again", "تلاش دوباره")}</button></div>
          </>
        ) : rate === undefined ? (
          <p role="status" className={styles.toolHint}>{t("No rate was published for this currency.", "نرخی برای این ارز منتشر نشده است.")}</p>
        ) : amount.trim() && Number.isFinite(converted) ? (
          <output dir="ltr" className={styles.rateResult} aria-live="polite">{number} USD = {converted.toFixed(2)} {currency}</output>
        ) : (
          <p className={styles.toolHint}>{t("Enter an amount.", "مبلغی وارد کنید.")}</p>
        )}
        <p className={styles.toolHint}>{t("Rate source:", "منبع نرخ:")}{" "}
          <a className={styles.rateLink} href="https://www.exchangerate-api.com/"><bdi dir="ltr">exchangerate-api.com</bdi></a>
        </p>
      </section>
    </div>
  );
}
