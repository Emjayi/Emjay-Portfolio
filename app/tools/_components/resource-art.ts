import { Braces, Clapperboard, Code2, FileDiff, FileImage, Layers3, ScanLine } from "lucide-react"
import type { Art } from "@/app/components/resource-library"
import type { ToolId } from "@/lib/toolbox/catalog"

export const toolArt: Record<ToolId,Art> = {
  "context-pack": { icon:Layers3,mark:"CONTEXT.MD",tone:"gold",lines:["# Task","## Constraints","## References"] },
  "transcript-cleaner": { icon:Clapperboard,mark:"SUBTITLE → TEXT",tone:"blue",lines:["00:01.000 →","Remove cue timing","Keep spoken text"] },
  "redact-text": { icon:ScanLine,mark:"REDACTION",tone:"rose",lines:["Contact details","[EMAIL]","[PHONE]"] },
  "json-formatter": { icon:Braces,mark:"JSON → CSV",tone:"lilac",lines:['{ "task": "Review" }',"Array of records","task, status"] },
  "text-diff": { icon:FileDiff,mark:"VERSION DIFF",tone:"jade",lines:["Unchanged","− Before","+ After"] },
  "regex-tester": { icon:Code2,mark:"REGEX / G",tone:"blue",lines:["[A-Z]+-\\d+","WEB-104","WEB-109"] },
  "img-compressor": { icon:FileImage,mark:"IMAGE WORKBENCH",tone:"gold",lines:["Original image","Resize locally","Export WebP / JPG / PNG"] },
}
