import { getLocale } from "@/lib/locale-server";
import { generateMetadata as createMetadata } from "@/lib/seo-utils";
import { ToolsCatalog } from "./_components/tools-catalog";

export function generateMetadata() {
  const fa = getLocale() === "fa";
  return createMetadata({
    title: fa ? "جعبه‌ابزار" : "Toolbox",
    description: fa
      ? "ابزارهای رایگان تحت وب برای مرتب‌کردن JSON، تبدیل زمان، ساخت لینک، ویرایش متن و محاسبات روزمره."
      : "Free browser tools to format JSON, convert timestamps, build URLs, edit text, and handle everyday calculations.",
    canonical: "/tools",
  });
}

export default function Page() {
  return <ToolsCatalog />;
}
