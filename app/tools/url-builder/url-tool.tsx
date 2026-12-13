"use client";

import { useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { CopyButton, Field, ToolInput, ToolTextarea } from "../_components/tool-fields";
import { makeUrl, utmFields } from "../_components/tool-logic";
import styles from "../tools.module.css";

type Parameter = { id: number; key: string; value: string };

export function UrlTool() {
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
        <Field label="Destination URL">
          <ToolInput value={base} maxLength={4096} inputMode="url" autoComplete="off" spellCheck={false}
            placeholder="https://example.com/launch" onChange={event => setBase(event.target.value)} />
        </Field>
        <div className={styles.formSplit}>
          {utmFields.map(([key, label, example]) => (
            <Field key={key} label={`UTM ${label.toLowerCase()}`}>
              <ToolInput value={tags[key] ?? ""} maxLength={250} autoComplete="off" placeholder={example}
                onChange={event => setTags({ ...tags, [key]: event.target.value })} />
            </Field>
          ))}
        </div>
        {parameters.map((item, index) => (
          <div className={styles.paramRow} key={item.id}>
            <Field label={`Parameter ${index + 1} name`}>
              <ToolInput value={item.key} maxLength={250} onChange={event => setParameters(parameters.map(row => row.id === item.id ? { ...row, key: event.target.value } : row))} />
            </Field>
            <Field label={`Parameter ${index + 1} value`}>
              <ToolInput value={item.value} maxLength={1000} onChange={event => setParameters(parameters.map(row => row.id === item.id ? { ...row, value: event.target.value } : row))} />
            </Field>
            <button type="button" className={styles.toolButtonAlt} aria-label={`Remove parameter ${index + 1}`}
              onClick={() => setParameters(parameters.filter(row => row.id !== item.id))}><X size={15} aria-hidden /></button>
          </div>
        ))}
        <div className={styles.toolRow}>
          <button type="button" className={styles.toolButtonAlt} disabled={parameters.length >= 20}
            onClick={() => setParameters([...parameters, { id: nextId.current++, key: "", value: "" }])}><Plus size={15} aria-hidden /> Add parameter</button>
          <button type="button" className={styles.toolButtonAlt}
            onClick={() => { setBase(""); setTags({}); setParameters([]); }}
            disabled={!base && !Object.values(tags).some(Boolean) && !parameters.length}>Clear</button>
        </div>
        {error ? <p className={styles.toolError} role="alert">{error}</p> : null}
      </div>
      <section className={styles.toolOutput} aria-label="Generated URL">
        <div className={styles.outputHead}><h2>Generated URL</h2></div>
        <label className={styles.toolLabel}>
          <span className={styles.visuallyHidden}>URL to copy</span>
          <ToolTextarea readOnly value={output} placeholder="Enter a destination URL to start." />
        </label>
        <CopyButton label="Copy URL" value={output} />
        <p className={styles.toolHint}>Existing parameters and fragments stay in place. A new value replaces the matching UTM tag; custom parameters are added at the end.</p>
      </section>
    </div>
  );
}
