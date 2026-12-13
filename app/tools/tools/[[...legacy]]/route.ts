import { aliases, getTool } from "../../_components/tools-data";

export function GET(request: Request, { params }: { params: { legacy?: string[] } }) {
  const search = new URL(request.url).search;
  if (!params.legacy?.length) {
    return new Response(null, { status: 308, headers: { Location: `/tools${search}` } });
  }
  if (params.legacy.length !== 1) return new Response("Tool not found.", { status: 404 });
  const [path] = params.legacy;
  const canonical = aliases.get(path) ?? path;
  if (!getTool(canonical)) return new Response("Tool not found.", { status: 404 });
  return new Response(null, {
    status: 308,
    headers: { Location: `/tools/${canonical}${search}` },
  });
}
