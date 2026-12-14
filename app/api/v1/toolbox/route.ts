import { apiTools, inputLimit, runTool, ToolError, type ApiTool } from "@/lib/toolbox/transforms"
export const runtime = "edge"
export const dynamic = "force-dynamic"
const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex" }

export function GET() {
  return Response.json({
    version: 1, documentation: "https://www.emjayi.ir/developers", tools: apiTools,
    method: "POST", contentType: "application/json", maxRequestBytes: inputLimit,
    required: ["tool","input"], optional: ["secondary","mode"], jsonModes: ["format","minify","csv"],
  }, {headers})
}
export async function POST(request: Request) {
  const fail = (status: number, error: string) => Response.json({error}, {status,headers})
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return fail(415,"Use application/json.")
  if (Number(request.headers.get("content-length") ?? 0) > inputLimit) return fail(413,"Request is over 65536 UTF-8 bytes.")
  if (!request.body) return fail(400,"Expected a JSON body.")
  const reader = request.body.getReader()
  const decoder = new TextDecoder("utf-8", {fatal:true})
  let size = 0, text = ""
  let body: unknown
  try {
    for (;;) {
      const chunk = await reader.read()
      if (chunk.done) break
      size += chunk.value.byteLength
      if (size > inputLimit) {
        void reader.cancel().catch(() => {})
        return fail(413,"Request is over 65536 UTF-8 bytes.")
      }
      text += decoder.decode(chunk.value, {stream:true})
    }
    body = JSON.parse(text + decoder.decode())
  } catch {
    return fail(400,"Expected valid UTF-8 JSON.")
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return fail(400,"Expected a JSON object.")
  const data = body as Record<string,unknown>
  if (Object.keys(data).some(key => !["tool","input","secondary","mode"].includes(key)) ||
    typeof data.tool !== "string" || !apiTools.includes(data.tool as ApiTool) || typeof data.input !== "string" ||
    (data.secondary !== undefined && (data.tool !== "context-pack" || typeof data.secondary !== "string")) ||
    (data.mode !== undefined && (data.tool !== "json-formatter" || typeof data.mode !== "string")))
    return fail(400,"Invalid tool, input, or options. See /developers.")
  try {
    const tool = data.tool as ApiTool
    return Response.json({tool,...runTool({tool,input:data.input,secondary:data.secondary as string|undefined,mode:data.mode as string|undefined})},{headers})
  } catch (error) {
    if (error instanceof ToolError) return fail(422,error.code)
    return fail(422,"Unable to process this input.")
  }
}
