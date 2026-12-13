"use client";
import { useCallback } from "react";
import { useLocale } from "@/app/components/locale-provider";

const messages: Record<string, string> = {
  "Enter an ISO date (for example, 2026-01-01T12:00:00Z) or switch the input type.": "تاریخ را در قالب ISO وارد کنید (مثلاً 2026-01-01T12:00:00Z) یا نوع ورودی را تغییر دهید.",
  "This date or time does not exist.": "این تاریخ یا ساعت معتبر نیست.",
  "Enter a numeric Unix timestamp.": "زمان یونیکس را به‌صورت عدد وارد کنید.",
  "This value is outside the supported date range.": "این مقدار خارج از محدودهٔ تاریخ‌های پشتیبانی‌شده است.",
  "Enter the full URL, including https:// or http://.": "نشانی کامل را همراه با https:// یا http:// وارد کنید.",
  "Only HTTP and HTTPS URLs are supported.": "فقط نشانی‌های HTTP و HTTPS پشتیبانی می‌شوند.",
  "Remove any username or password from the URL first.": "ابتدا نام کاربری یا رمز را از نشانی حذف کنید.",
  "Enter an expression up to 160 characters.": "عبارتی حداکثر ۱۶۰ نویسه‌ای وارد کنید.",
  "The expression is nested too deeply.": "تعداد پرانتزهای تودرتو بیش از حد است.",
  "Close the parenthesis.": "پرانتز را ببندید.",
  "Enter a valid expression using numbers and +, −, ×, or ÷.": "عبارت معتبری با اعداد و عملگرهای +، −، ×، ÷ وارد کنید.",
  "Cannot divide by zero.": "تقسیم بر صفر ممکن نیست.",
  "Check the operators and parentheses.": "عملگرها و پرانتزها را بررسی کنید.",
  "The result is too large.": "نتیجه بیش از حد بزرگ است."
};

export function useToolLocale() {
  const locale = useLocale();
  const fa = locale === "fa";
  const t = useCallback((en: string, persian: string) => fa ? persian : en, [fa]);
  const n = (value: number) => value.toLocaleString(fa ? "fa-IR" : "en-US", { useGrouping: false });
  const errorText = (message: string) => fa && message ? messages[message] ?? "ورودی را بررسی کنید و دوباره امتحان کنید." : message;
  return { locale, fa, t, n, errorText };
}

export function latinDigits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 0x0f)).replace(/٫/g, ".");
}
