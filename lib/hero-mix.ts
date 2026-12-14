export const heroEntryHeader = "x-emjayi-hero-entry"
const palettes = [
  [172, 221], // Tide
  [9, 43],    // Ember
  [280, 328], // Ultraviolet
  [91, 155],  // Canopy
  [39, 186],  // Blueprint
  [344, 14],  // Rose quartz
  [38, 53],   // Brass
] as const
export const heroMixCount = palettes.length
export function newHeroSeed() {
  return Math.floor(Math.random() * 0x1_0000_0000)
}
export function heroSample(seed: number, channel: number) {
  let bits = (seed + Math.imul(channel + 1, 0x9e3779b9)) | 0
  bits = Math.imul(bits ^ (bits >>> 16), 0x21f0aaad)
  bits = Math.imul(bits ^ (bits >>> 15), 0x735a2d97)
  return ((bits ^ (bits >>> 15)) >>> 0) / 0x1_0000_0000
}
export function heroPalette(mix: number, seed: number) {
  return (palettes[mix] ?? palettes[0]).map((hue, side) => {
    const tilt = Math.round((heroSample(seed, side) - 0.5) * 16)
    return `hsl(${hue + tilt} 85% ${Math.round(53 + heroSample(seed, side + 2) * 13)}%)`
  })
}
