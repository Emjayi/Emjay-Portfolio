import { notFound, permanentRedirect } from "next/navigation";
import { aliases } from "../_components/tools-data";

export default function Page({ params }: { params: { alias: string } }) {
  const canonical = aliases.get(params.alias);
  if (!canonical) notFound();
  permanentRedirect(`/tools/${canonical}`);
}
