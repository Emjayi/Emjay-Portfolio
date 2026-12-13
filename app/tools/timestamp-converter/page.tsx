import { toolMetadata } from "../_components/tool-metadata";
import { TimestampTool } from "./timestamp-tool";

export function generateMetadata() { return toolMetadata("timestamp-converter"); }
export default function Page() { return <TimestampTool />; }
