import { toolMetadata } from "../_components/tool-metadata";
import { UrlTool } from "./url-tool";

export function generateMetadata() { return toolMetadata("url-builder"); }
export default function Page() { return <UrlTool />; }
