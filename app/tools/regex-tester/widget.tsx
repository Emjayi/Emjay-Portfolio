"use client";

import { useEffect, useRef, useState } from "react";
import { useToolLocale } from "../_components/tool-locale";
import { Clipboard, FlaskConical } from "lucide-react";
import { findWorkbench } from "@/lib/toolbox/catalog";
import s from "../studio.module.css";

type Status = "idle" | "running" | "done" | "invalid" | "timeout" | "worker-error";
type WorkerResponse = { ready: true } | { error: "invalid" } | { matches: string[] };
const pageSize = 100;

export default function RegexTester() {
  const { t, n } = useToolLocale();
  const [pattern, setPattern] = useState("");
  const [text, setText] = useState("");
  const [matches, setMatches] = useState<string[]>([]);
  const [visible, setVisible] = useState(pageSize);
  const [copied, setCopied] = useState("");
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
    setCopied("");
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
    setCopied("");
    setStatus("idle");
  }

  const failure = status === "invalid" ? t("Invalid Regular Expression", "عبارت منظم نامعتبر است")
    : status === "timeout" ? t("This pattern took too long. Try a simpler pattern or shorter sample.", "بررسی بیش از حد طول کشید. الگو را ساده‌تر کنید یا متن کوتاه‌تری وارد کنید.")
    : status === "worker-error" ? t("The background tester could not start.", "ابزار آزمایش در پس‌زمینه اجرا نشد.") : "";

  const example=findWorkbench("regex-tester")
  return <div className={s.workbench}>
    <form className={s.pane} onSubmit={event=>{event.preventDefault();check()}}>
      <div className={s.paneHead}><div><span className={s.index}>01</span><h2>{t("Source","ورودی")}</h2></div>
        <button type="button" onClick={()=>{setPattern(example.example);setText(example.reference??"");reset()}}><FlaskConical size={15} aria-hidden/>{t("Example","مثال")}</button></div>
      <label className={s.field}>{t("Regular expression pattern","الگوی عبارت منظم")}<input dir="ltr" value={pattern} maxLength={2000} spellCheck={false} onChange={e=>{setPattern(e.target.value);reset()}} /></label>
      <label className={s.field}>{t("Sample text","متن نمونه")}<textarea dir="auto" rows={9} value={text} maxLength={100000} onChange={e=>{setText(e.target.value);reset()}} /></label>
      <div className={s.paneFoot}><button className={s.primary} type="submit" disabled={!pattern||status==="running"}>{t("Test pattern","آزمایش الگو")}</button></div>
    </form>
    <section className={s.pane} aria-label={t("Matches","موارد منطبق")}>
      <div className={s.paneHead}><div><span className={s.index}>02</span><h2>{t("Matches","موارد منطبق")}</h2></div><span className={s.filetype}>JS / G</span></div>
      {failure&&<p role="alert" className={s.error}>{failure}</p>}
      {status==="running"&&<p role="status" className={s.footnote}>{t("Checking…","در حال بررسی…")}</p>}
      {status==="done"?<>
        <p role="status" className={s.footnote}>{t(`${n(matches.length)} matches`,`${n(matches.length)} مورد منطبق`)}</p>
        {matches.length>0&&<ol className={s.matchList}>{matches.slice(0,visible).map((match,index)=><li key={index} dir="auto">{match||t("(empty match)","(تطبیق خالی)")}</li>)}</ol>}
        <div className={s.paneFoot}>
          {matches.length>visible&&<button className={s.quiet} type="button" onClick={()=>setVisible(x=>x+pageSize)}>{t("Show more","نمایش موارد بیشتر")}</button>}
          <button className={s.quiet} disabled={!matches.length} type="button" onClick={async()=>{try{await navigator.clipboard.writeText(matches.join("\n"));setCopied(t("Copied.","کپی شد."))}catch{setCopied(t("Clipboard unavailable.","کلیپ‌بورد در دسترس نیست."))}}}><Clipboard size={16} aria-hidden/>{t("Copy matches","کپی موارد منطبق")}</button>
        </div><p role="status" className={s.footnote}>{copied}</p>
      </>:<div className={s.placeholder}><p>{t("Matched text will appear here.","متن منطبق اینجا دیده می‌شود.")}</p></div>}
    </section>
  </div>
}
