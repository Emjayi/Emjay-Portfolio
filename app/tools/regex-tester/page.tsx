import { StudioPage, workbenchMetadata } from "../_components/studio-page"
import Widget from "./widget"
export function generateMetadata() { return workbenchMetadata("regex-tester") }
export default function Page() { return <StudioPage id="regex-tester"><Widget /></StudioPage> }
