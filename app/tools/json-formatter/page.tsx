import { StudioPage, workbenchMetadata } from "../_components/studio-page"
export function generateMetadata() { return workbenchMetadata("json-formatter") }
export default function Page() { return <StudioPage id="json-formatter" /> }
