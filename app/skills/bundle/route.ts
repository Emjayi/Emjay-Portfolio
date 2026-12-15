import { readSkill, readSkillReadme, skillNames } from "../source"

// Store these small text files without compression. Both downloads read the
// exact same checked-in files that the install prompt points to.
function zip(entries: { path: string; text: string }[]) {
  const crc32 = (payload: Buffer) => {
    let crc = -1
    for (const byte of payload) {
      crc ^= byte
      for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
    }
    return (crc ^ -1) >>> 0
  }
  const data: Buffer[] = [], directory: Buffer[] = []
  let offset = 0
  let directorySize = 0
  for (const item of entries) {
    const body = Buffer.from(item.text, "utf8")
    const name = Buffer.from(item.path, "utf8")
    const crc = crc32(body)
    const local = Buffer.alloc(30)
    local.writeUInt32LE(0x04034b50); local.writeUInt16LE(20, 4)
    local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(33, 12)
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(body.length, 18); local.writeUInt32LE(body.length, 22)
    local.writeUInt16LE(name.length, 26)
    const central = Buffer.alloc(46)
    central.writeUInt32LE(0x02014b50); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6)
    central.writeUInt16LE(0x0800, 8); central.writeUInt16LE(33, 14)
    central.writeUInt32LE(crc, 16); central.writeUInt32LE(body.length, 20); central.writeUInt32LE(body.length, 24)
    central.writeUInt16LE(name.length, 28); central.writeUInt32LE(offset, 42)
    data.push(local, name, body); directory.push(central, name)
    offset += local.length + name.length + body.length
    directorySize += central.length + name.length
  }
  const end = Buffer.alloc(22)
  end.writeUInt32LE(0x06054b50)
  end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10)
  end.writeUInt32LE(directorySize, 12); end.writeUInt32LE(offset, 16)
  return Buffer.concat([...data, ...directory, end])
}

export function GET() {
  const entries = [{ path:"README.md",text:readSkillReadme() }, ...skillNames.map(name=>({
    path:`skills/${name}/SKILL.md`,text:readSkill(name) ?? "",
  }))]
  return new Response(zip(entries), { headers: {
    "Content-Type": "application/zip",
    "Content-Disposition": 'attachment; filename="emjayi-skills.zip"',
    "X-Content-Type-Options": "nosniff",
  } })
}
