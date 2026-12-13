import { generateMetadata } from "@/lib/seo-utils";
import { ToolsCatalog } from "./_components/tools-catalog";

export const metadata = generateMetadata({
  title: "Toolbox",
  description: "Free browser tools to format JSON, convert timestamps, build URLs, edit text, and handle everyday calculations.",
  canonical: "/tools",
})

export default function Page() {
  return <ToolsCatalog />;
}
