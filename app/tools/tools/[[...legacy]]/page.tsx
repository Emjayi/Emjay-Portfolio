import { notFound, permanentRedirect } from "next/navigation";
import { aliases, getTool } from "../../_components/tools-data";

export default function Page({ params }: { params: { legacy?: string[] } }) {
  if (!params.legacy?.length) permanentRedirect("/tools");
  if (params.legacy.length !== 1) notFound();
  const [path] = params.legacy;
  const canonical = aliases.get(path) ?? path;
  if (!getTool(canonical)) notFound();
  permanentRedirect(`/tools/${canonical}`);
}
