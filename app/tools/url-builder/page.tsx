import type { Metadata } from "next";
import { UrlTool } from "./url-tool";

export const metadata: Metadata = {
  title: "URL Builder | Emjay Sepahi",
  description: "Build campaign URLs with UTM tags and custom query parameters without uploading any data.",
  alternates: { canonical: "https://www.emjayi.ir/tools/url-builder" },
};
export default function Page() { return <UrlTool />; }
