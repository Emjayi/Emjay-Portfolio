import { toolMetadata } from "../_components/tool-metadata";
import { TextStatsTool } from "./text-stats-tool";

export function generateMetadata() { return toolMetadata("text-stats"); }
export default function Page() { return <TextStatsTool />; }
