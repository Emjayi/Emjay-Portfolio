export type DateMode = "auto" | "seconds" | "milliseconds" | "iso";

const isoDate = /^(\d{4})-(\d{2})-(\d{2})(?:[Tt ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?([Zz]|[+-](?:0\d|1\d|2[0-3]):[0-5]\d)?)?$/;

export function readTimestamp(value: string, mode: DateMode): Date {
  const input = value.trim();
  const numeric = /^[+-]?\d+(?:\.\d+)?$/.test(input);
  const selected = mode === "auto" ? (numeric ? (input.replace(/^[+-]/, "").split(".")[0].length >= 12 ? "milliseconds" : "seconds") : "iso") : mode;
  let date: Date;
  if (selected === "iso") {
    const match = isoDate.exec(input);
    if (!match) throw new Error("Enter an ISO date (for example, 2026-01-01T12:00:00Z) or switch the input type.");
    const [, year, month, day, hour, min, sec, fragment, zone] = match;
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);
    const calendar = new Date(0);
    calendar.setUTCFullYear(y, m - 1, d);
    if (calendar.getUTCMonth() !== m - 1 || calendar.getUTCDate() !== d || Number(hour || "0") > 23 || Number(min || "0") > 59 || Number(sec || "0") > 59) {
      throw new Error("This date or time does not exist.");
    }
    date = new Date(hour
      ? `${year}-${month}-${day}T${hour}:${min}:${sec ?? "00"}${fragment ? `.${fragment.padEnd(3, "0")}` : ""}${(zone || "Z").toUpperCase()}`
      : `${year}-${month}-${day}T00:00:00Z`);
  } else {
    if (!numeric) throw new Error("Enter a numeric Unix timestamp.");
    date = new Date(Number(input) * (selected === "seconds" ? 1000 : 1));
  }
  if (!Number.isFinite(date.getTime())) throw new Error("This value is outside the supported date range.");
  return date;
}

export const utmFields = [
  ["utm_source", "Source", "newsletter"],
  ["utm_medium", "Medium", "email"],
  ["utm_campaign", "Campaign", "launch"],
  ["utm_content", "Content", "header-link"],
  ["utm_term", "Term", "optional"],
] as const;

type Parameter = { key: string; value: string };

export function makeUrl(base: string, tags: Record<string, string>, parameters: Parameter[]) {
  let url: URL;
  try { url = new URL(base.trim()); } catch { throw new Error("Enter the full URL, including https:// or http://."); }
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Only HTTP and HTTPS URLs are supported.");
  if (url.username || url.password) throw new Error("Remove any username or password from the URL first.");

  for (const [key] of utmFields) {
    const value = tags[key]?.trim();
    if (value) url.searchParams.set(key, value);
  }
  for (const { key, value } of parameters) {
    if (key.trim()) url.searchParams.append(key.trim(), value);
  }
  return url.toString();
}

const wordSegmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, { granularity: "word" }) : null;

export function measureText(input: string) {
  let words = 0;
  if (wordSegmenter) {
    for (const part of wordSegmenter.segment(input)) if (part.isWordLike) words++;
  } else {
    words = input.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}\u200c]*(?:['’][\p{L}\p{M}\p{N}\u200c]+)*/gu)?.length ?? 0;
  }
  const noSpace = input.replace(/\s/g, "");
  return {
    words,
    characters: Array.from(input).length,
    charactersNoSpace: Array.from(noSpace).length,
    lines: input ? input.split(/\r\n|\r|\n/).length : 0,
    paragraphs: input.trim() ? input.trim().split(/(?:\r\n|\r|\n)[\t ]*(?:\r\n|\r|\n)(?:[\t ]*(?:\r\n|\r|\n))*/).length : 0,
    bytes: new TextEncoder().encode(input).length,
    readingSeconds: Math.ceil(words * 60 / 225),
  };
}

export function arithmetic(input: string): number {
  const str = input.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  if (!str || str.length > 160) throw new Error("Enter an expression up to 160 characters.");
  let cursor = 0;

  function factor(depth = 0): number {
    if (depth > 35) throw new Error("The expression is nested too deeply.");
    const sign = str[cursor];
    if (sign === "+" || sign === "-") {
      cursor++;
      const result = factor(depth + 1);
      return sign === "-" ? -result : result;
    }
    if (str[cursor] === "(") {
      cursor++;
      const result = expression(depth + 1);
      if (str[cursor++] !== ")") throw new Error("Close the parenthesis.");
      return result;
    }
    const match = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i.exec(str.slice(cursor));
    if (!match) throw new Error("Enter a valid expression using numbers and +, −, ×, or ÷.");
    cursor += match[0].length;
    return Number(match[0]);
  }

  function term(depth: number): number {
    let result = factor(depth);
    while (str[cursor] === "*" || str[cursor] === "/") {
      const operator = str[cursor++];
      const next = factor(depth);
      if (operator === "/" && next === 0) throw new Error("Cannot divide by zero.");
      result = operator === "*" ? result * next : result / next;
    }
    return result;
  }

  function expression(depth: number): number {
    let result = term(depth);
    while (str[cursor] === "+" || str[cursor] === "-") {
      const operator = str[cursor++];
      const next = term(depth);
      result = operator === "+" ? result + next : result - next;
    }
    return result;
  }

  const result = expression(0);
  if (cursor !== str.length) throw new Error("Check the operators and parentheses.");
  if (!Number.isFinite(result)) throw new Error("The result is too large.");
  return result;
}
