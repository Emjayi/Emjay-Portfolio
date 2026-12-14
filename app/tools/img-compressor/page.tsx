import { StudioPage, workbenchMetadata } from "../_components/studio-page"
import Widget from "./widget"
export function generateMetadata() { return workbenchMetadata("img-compressor") }
export default function Page() { return <StudioPage id="img-compressor"><Widget /></StudioPage> }
