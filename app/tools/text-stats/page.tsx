import type { Metadata } from "next";
import { TextStatsTool } from "./text-stats-tool";

export const metadata: Metadata = {
  title: "Text Stats | Emjay Sepahi",
  description: "Count words, characters, lines, and UTF-8 bytes, and estimate reading time without uploading your text.",
  alternates: { canonical: "https://www.emjayi.ir/tools/text-stats" },
};
export default function Page() { return <TextStatsTool />; }
