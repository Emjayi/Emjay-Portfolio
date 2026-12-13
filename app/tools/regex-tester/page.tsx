"use client";

import { useEffect, useRef, useState } from "react";
import { useToolLocale } from "../_components/tool-locale";
import { Field, ToolInput, ToolTextarea } from "../_components/tool-fields";
import styles from "../tools.module.css";

type Status = "idle" | "running" | "done" | "invalid" | "timeout" | "worker-error";
type WorkerResponse = { ready: true } | { error: "invalid" } | { matches: string[] };
const pageSize = 100;

export default function RegexTester() {
  const { t, n } = useToolLocale();
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [matches, setMatches] = useState<string[]>([]);
  const [visible, setVisible] = useState(pageSize);
  const [status, setStatus] = useState<Status>("idle");
  const active = useRef<{ worker: Worker; timer: ReturnType<typeof setTimeout> } | null>(null);

  function stop() {
    if (active.current) {
      clearTimeout(active.current.timer);
      active.current.worker.terminate();
      active.current = null;
    }
  }

  useEffect(() => stop, []);

  function check() {
    if (!pattern) return;
    stop();
    setMatches([]);
    setVisible(pageSize);
    setStatus("running");
    try {
      // A complex expression can never take over the page's rendering thread.
      const worker = new Worker(new URL("./regex.worker.ts", import.meta.url), { type: "module" });
      function finish(next: Status) {
        if (active.current?.worker !== worker) return;
        stop();
        setStatus(next);
      }
      active.current = { worker, timer: setTimeout(() => finish("worker-error"), 10000) };
      worker.onerror = () => finish("worker-error");
      worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
        if (active.current?.worker !== worker) return;
        const payload = event.data;
        if ("ready" in payload) {
          clearTimeout(active.current.timer);
          active.current.timer = setTimeout(() => finish("timeout"), 1500);
          worker.postMessage({ pattern, text });
        } else if ("matches" in payload) {
          setMatches(payload.matches);
          finish("done");
        } else {
          finish("invalid");
        }
      };
    } catch {
      setStatus("worker-error");
    }
  }

  function reset() {
    stop();
    setMatches([]);
    setStatus("idle");
  }

  const failure = status === "invalid" ? t("Invalid Regular Expression", "عبارت منظم نامعتبر است")
    : status === "timeout" ? t("This pattern took too long. Try a simpler pattern or shorter sample.", "بررسی بیش از حد طول کشید. الگو را ساده‌تر کنید یا متن کوتاه‌تری وارد کنید.")
    : status === "worker-error" ? t("The background tester could not start.", "ابزار آزمایش در پس‌زمینه اجرا نشد.") : "";

  return (
    <div className={styles.toolGrid}>
      <form className={styles.toolForm} onSubmit={event => { event.preventDefault(); check(); }}>
        <Field label={t("Regular expression pattern", "الگوی عبارت منظم")} hint={t("Matches use the global flag.", "الگو روی همهٔ موارد منطبق اعمال می‌شود.")}>
          <ToolInput dir="ltr" value={pattern} maxLength={2000}
            placeholder={t("Enter Regex Pattern", "الگوی عبارت منظم را وارد کنید")}
            spellCheck={false} onChange={event => { setPattern(event.target.value); reset(); }} />
        </Field>
        <Field label={t("Sample text", "متن نمونه")}>
          <ToolTextarea rows={5} value={text} maxLength={100000}
            placeholder={t("Enter Text", "متن آزمایشی را وارد کنید")}
            onChange={event => { setText(event.target.value); reset(); }} />
        </Field>
        <div className={styles.toolRow}>
          <button type="submit" className={styles.toolButton} disabled={!pattern || status === "running"}>{t("Test", "آزمایش")}</button>
        </div>
      </form>
      <section className={styles.toolOutput} aria-label={t("Matches", "موارد منطبق")}>
        <div className={styles.outputHead}><h2>{t("Matches", "موارد منطبق")}</h2></div>
        {!!failure && <p role="alert" className={styles.toolError}>{failure}</p>}
        {status === "running" && <p role="status" className={styles.toolHint}>{t("Checking…", "در حال بررسی…")}</p>}
        {status === "done" && (
          <>
            <p role="status" className={styles.toolHint}>{t(`${n(matches.length)} matches`, `${n(matches.length)} مورد منطبق`)}</p>
            <ol className={styles.matches}>{matches.slice(0, visible).map((match, index) => (
              <li key={index} dir="auto">{match || t("(empty match)", "(تطبیق خالی)")}</li>
            ))}</ol>
            {matches.length > visible && <div className={styles.toolRow}><button type="button" className={styles.toolButtonAlt}
              onClick={() => setVisible(value => value + pageSize)}>{t("Show more matches", "نمایش موارد بیشتر")}</button></div>}
          </>
        )}
      </section>
    </div>
  );
}
