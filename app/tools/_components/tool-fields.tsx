"use client";

import { Clipboard, Check } from "lucide-react";
import { useState, type ComponentProps, type ReactNode } from "react";
import { useToolLocale } from "./tool-locale";
import styles from "../tools.module.css";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className={styles.toolLabel}><span>{label}</span>{children}{hint ? <small>{hint}</small> : null}</label>;
}
export function ToolInput({ className, ...props }: ComponentProps<"input">) {
  return <input dir={props.type === "number" || props.inputMode === "url" ? "ltr" : "auto"} {...props} className={[styles.toolInput, className].filter(Boolean).join(" ")} />;
}
export function ToolTextarea(props: ComponentProps<"textarea">) {
  return <textarea dir="auto" {...props} className={styles.toolTextarea} />;
}
export function ToolSelect(props: ComponentProps<"select">) {
  return <select {...props} className={styles.toolInput} />;
}
export function CopyButton({ value, label: customLabel }: { value: string; label?: string }) {
  const { t } = useToolLocale();
  const label = customLabel ?? t("Copy", "کپی");
  const [previous, setPrevious] = useState<string>();
  const [copied, setCopied] = useState<boolean>();
  const visible = value && previous === value;
  return (
    <div className={styles.toolRow}>
      <button type="button" className={styles.toolButtonAlt} onClick={async () => {
        let result = false;
        try { await navigator.clipboard.writeText(value); result = true; } catch { /* Some browsers deny clipboard access. */ }
        setPrevious(value);
        setCopied(result);
      }} disabled={!value} aria-label={label}>
        {visible && copied ? <Check size={15} aria-hidden /> : <Clipboard size={15} aria-hidden />}
        {visible && copied ? t("Copied", "کپی شد") : label}
      </button>
      <span className={styles.copyStatus} role="status" data-copied={visible ? copied : undefined}>{visible ? (copied ? t("Copied to clipboard", "در حافظهٔ موقت کپی شد") : t("Clipboard unavailable. Select and copy the result.", "دسترسی به کپی خودکار ممکن نیست. نتیجه را انتخاب و کپی کنید.")) : ""}</span>
    </div>
  );
}
