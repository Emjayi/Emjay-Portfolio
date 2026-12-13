import type { Metadata } from "next";
import { TimestampTool } from "./timestamp-tool";

export const metadata: Metadata = {
  title: "Timestamp Converter | Emjay Sepahi",
  description: "Convert Unix timestamps, Unix milliseconds, and ISO dates to UTC and local time entirely in your browser.",
  alternates: { canonical: "https://www.emjayi.ir/tools/timestamp-converter" },
};
export default function Page() { return <TimestampTool />; }
