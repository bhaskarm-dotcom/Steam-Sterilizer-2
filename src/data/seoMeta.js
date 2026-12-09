// Single source for generated meta descriptions (used by pages at runtime and by scripts/prerender-meta.mjs at build time).
export const productDescription = (p) => (p.summary ? `${p.name}: ${p.summary} JB Brothers, Ahmedabad.` : `${p.name} by JB Brothers, Ahmedabad. Details coming soon.`)
export const industryDescription = (i) => `${i.name}: one of the industries served by JB Brothers, food processing machinery from Ahmedabad, India.`
