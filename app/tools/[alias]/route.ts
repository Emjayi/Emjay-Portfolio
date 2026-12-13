import { aliases } from "../_components/tools-data";

export function GET(request: Request, { params }: { params: { alias: string } }) {
  const canonical = aliases.get(params.alias);
  if (!canonical) return new Response("Tool not found.", { status: 404 });
  return new Response(null, {
    status: 308,
    headers: { Location: `/tools/${canonical}${new URL(request.url).search}` },
  });
}
