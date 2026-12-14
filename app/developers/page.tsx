import { DeveloperReference, developerMetadata } from "./reference"

export function generateMetadata() {
  return developerMetadata("en")
}

export default function DevelopersPage() {
  return <DeveloperReference locale="en" />
}
