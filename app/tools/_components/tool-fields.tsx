"use client";

import { Clipboard, Check } from "lucide-react";
import { useState, type ComponentProps, type ReactNode } from "react";
import styles from "../tools.module.css";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return <label className={styles.toolLabel}><span>{label}</span>{children}{hint ? <small>{hint}</small> : null}</label>;
}
export function ToolInput(props: ComponentProps<"input">) {
  return <input {...props} className={styles.toolInput} />;
}
export function ToolTextarea(props: ComponentProps<"textarea">) {
  return <textarea {...props} className={styles.toolTextarea} />;
}
export function ToolSelect(props: ComponentProps<"select">) {
  return <select {...props} className={styles.toolInput} />;
}
export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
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
        {visible && copied ? "Copied" : label}
      </button>
      <span className={styles.copyStatus} role="status">{visible ? (copied ? "Copied to clipboard" : "Clipboard unavailable. Select and copy the result.") : ""}</span>
    </div>
  );
}
