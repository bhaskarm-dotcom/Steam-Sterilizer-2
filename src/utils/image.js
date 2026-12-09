import manifest from '../data/imageManifest.json'

// Build src / srcSet / dimensions for an optimised image key (see scripts/optimize-images.mjs).
export function imageProps(key, sizes = '100vw') {
  const m = manifest[key]
  if (!m) {
    if (import.meta.env.DEV) console.warn('[image] missing manifest entry:', key)
    return null
  }
  const widths = [...m.widths].sort((a, b) => a - b)
  const srcSet = widths.map((w) => `/images/${key}-${w}.webp ${w}w`).join(', ')
  const src = `/images/${key}-${widths[widths.length - 1]}.webp`
  return { src, srcSet, sizes, width: m.w, height: m.h }
}
