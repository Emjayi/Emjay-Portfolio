import { localPath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { aliases, getTool } from "../../_components/tools-data";

export function GET(request: Request, { params }: { params: { legacy?: string[] } }) {
  const locale = getLocale();
  const search = new URL(request.url).search;
  if (!params.legacy?.length) {
    return new Response(null, { status: 308, headers: { Location: localPath("/tools", locale) + search } });
  }
  if (params.legacy.length !== 1) return new Response(locale === "fa" ? "ابزار پیدا نشد." : "Tool not found.", { status: 404 });
  const [path] = params.legacy;
  const canonical = aliases.get(path) ?? path;
  if (!getTool(canonical)) return new Response(locale === "fa" ? "ابزار پیدا نشد." : "Tool not found.", { status: 404 });
  return new Response(null, {
    status: 308,
    headers: { Location: localPath(`/tools/${canonical}`, locale) + search },
  });
}
