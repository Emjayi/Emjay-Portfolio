import { localPath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { aliases } from "../_components/tools-data";

export function GET(request: Request, { params }: { params: { alias: string } }) {
  const locale = getLocale();
  const canonical = aliases.get(params.alias);
  if (!canonical) return new Response(locale === "fa" ? "ابزار پیدا نشد." : "Tool not found.", { status: 404 });
  return new Response(null, {
    status: 308,
    headers: { Location: localPath(`/tools/${canonical}`, locale) + new URL(request.url).search },
  });
}
