import { DeveloperReference, developerMetadata } from "@/app/developers/reference"

export function generateMetadata() {
  return developerMetadata("fa")
}

export default function DevelopersPageFa() {
  return <DeveloperReference locale="fa" />
}
