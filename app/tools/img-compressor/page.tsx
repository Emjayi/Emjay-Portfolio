"use client";

import { useEffect, useRef, useState } from "react";
import { Field, ToolInput } from "../_components/tool-fields";
import { useToolLocale } from "../_components/tool-locale";
import styles from "../tools.module.css";

type Output = { url: string; size: number; filename: string };

export default function ImageCompressor() {
  const { t, n } = useToolLocale();
  const [file, setFile] = useState<File | null>(null);
  const [output, setOutput] = useState<Output | null>(null);
  const [quality, setQuality] = useState(80);
  const [progress, setProgress] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const active = useRef<AbortController | null>(null);
  const preview = useRef<string | null>(null);
  const fraction = quality / 100;
  const maxSizeMB = fraction * 5;
  const maxWidthOrHeight = Math.round(fraction * 4096);

  function clearPreview() {
    if (preview.current) URL.revokeObjectURL(preview.current);
    preview.current = null;
  }

  useEffect(() => () => {
    active.current?.abort();
    if (preview.current) URL.revokeObjectURL(preview.current);
  }, []);

  async function compress() {
    if (!file || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setProgress(0);
    setFailed(false);
    clearPreview();
    setOutput(null);
    try {
      // Only download the codec when someone actually uses the compressor.
      const { default: imageCompression } = await import("browser-image-compression");
      if (controller.signal.aborted) return;
      const result = await imageCompression(file, {
        initialQuality: fraction,
        maxSizeMB,
        maxWidthOrHeight,
        signal: controller.signal,
        useWebWorker: true,
        onProgress: value => {
          if (!controller.signal.aborted) setProgress(Math.round(value));
        },
      });
      if (controller.signal.aborted) return;
      const url = URL.createObjectURL(result);
      preview.current = url;
      setOutput({ url, size: result.size, filename: result.name || file.name });
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      if (active.current === controller) {
        active.current = null;
        setProgress(null);
      }
    }
  }

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label={t("Choose an image", "انتخاب تصویر")}>
          <ToolInput type="file" className={styles.fileInput} accept="image/*" onChange={event => {
            active.current?.abort();
            active.current = null;
            clearPreview();
            setProgress(null);
            setOutput(null);
            setFailed(false);
            setFile(event.target.files?.[0] ?? null);
          }} />
        </Field>
        <Field label={t("Compression level", "درجهٔ فشرده‌سازی")}>
          <ToolInput type="range" dir="ltr" min={1} max={100} value={quality}
            onChange={event => setQuality(event.target.valueAsNumber)} />
        </Field>
        <p className={styles.toolHint}>
          {t("Level:", "درجه:")} <bdi dir="ltr">{quality}%</bdi> · {t("Max size:", "حداکثر حجم:")}{" "}
          <bdi dir="ltr">{maxSizeMB.toFixed(2)} MB</bdi> · {t("Max dimension:", "حداکثر طول یا عرض:")}{" "}
          <bdi dir="ltr">{maxWidthOrHeight} px</bdi>
        </p>
        <div className={styles.toolRow}>
          <button type="button" className={styles.toolButton} onClick={compress} disabled={!file || progress !== null}>
            {t("Compress Image", "فشرده‌کردن تصویر")}
          </button>
        </div>
        {failed && <p role="alert" className={styles.toolError}>{t("Could not compress this image. Try a JPG, PNG, or WebP.", "فشرده‌سازی این تصویر ممکن نشد. یک فایل JPG، PNG یا WebP امتحان کنید.")}</p>}
      </div>
      <section className={styles.toolOutput} aria-label={t("Compressed image", "تصویر فشرده‌شده")}>
        <div className={styles.outputHead}><h2>{t("Compressed image", "تصویر فشرده‌شده")}</h2></div>
        {output ? (
          <>
            {/* Keep a single object URL for the local preview and download. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.imagePreview} src={output.url} alt={t("Compressed image preview", "پیش‌نمایش تصویر فشرده‌شده")} />
            {file && <p className={styles.toolHint}>
              {t("Original:", "حجم اولیه:")} <bdi dir="ltr">{n(Math.round(file.size / 1024))} {t("KB", "کیلوبایت")}</bdi>
              {" · "}{t("Compressed:", "حجم فشرده‌شده:")} <bdi dir="ltr">{n(Math.round(output.size / 1024))} {t("KB", "کیلوبایت")}</bdi>
            </p>}
            <div className={styles.toolRow}><a className={styles.toolButtonAlt} href={output.url} download={output.filename}>
              {t("Download Compressed Image", "دانلود تصویر فشرده‌شده")}
            </a></div>
          </>
        ) : (
          <p role="status" className={styles.toolHint}>{progress === null
            ? t("Your image is processed on this device.", "تصویر روی همین دستگاه پردازش می‌شود.")
            : t(`Compressing… ${progress}%`, `در حال فشرده‌سازی… ${n(progress)}٪`)}</p>
        )}
      </section>
    </div>
  );
}
