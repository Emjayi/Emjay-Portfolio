export const heroEntryHeader = "x-emjayi-hero-entry"

const palettes = [
  [24, 252],  // Ember + violet
  [171, 218], // Tide
  [336, 21],  // Neon braid
  [255, 299], // Orchid
  [174, 48],  // Lenses
  [43, 208],  // Comet
  [264, 146], // Aurora
] as const

export const heroMixCount = palettes.length

export function newHeroSeed() {
  return Math.floor(Math.random() * 0x1_0000_0000)
}

// A small deterministic hash: server output, hydration and CSS share the same scene.
export function heroSample(seed: number, channel: number) {
  let bits = (seed + Math.imul(channel + 1, 0x9e3779b9)) | 0
  bits = Math.imul(bits ^ (bits >>> 16), 0x21f0aaad)
  bits = Math.imul(bits ^ (bits >>> 15), 0x735a2d97)
  return ((bits ^ (bits >>> 15)) >>> 0) / 0x1_0000_0000
}

export function heroPalette(mix: number, seed: number) {
  const pair = palettes[mix] ?? palettes[0]
  return pair.map((hue, side) => {
    const tilt = Math.round((heroSample(seed, side) - 0.5) * 24)
    const sat = Math.round(77 + heroSample(seed, side + 2) * 15)
    const light = Math.round(50 + heroSample(seed, side + 4) * 12)
    return `hsl(${hue + tilt} ${sat}% ${light}%)`
  })
}
