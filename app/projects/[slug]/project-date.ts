const formats = {
  en: new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }),
  fa: new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", { dateStyle: "long", timeZone: "UTC" }),
}

/** Catalog dates are ISO date-only, independent of the visitor's time zone. */
export function projectDateLabel(isoDate: string | null | undefined, locale: keyof typeof formats) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null
  const date = new Date(`${isoDate}T00:00:00Z`)
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== isoDate) return null
  return formats[locale].format(date)
}
