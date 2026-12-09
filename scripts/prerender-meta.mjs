// Post-build: writes dist/<route>/index.html with route-specific <title>, description, canonical and Open Graph tags,
// so crawlers and link-preview bots that do not run JavaScript still get unique metadata. The SPA then takes over.
import fs from 'node:fs'
import path from 'node:path'
import { products } from '../src/data/products.js'
import { industries } from '../src/data/industries.js'
import { pages } from '../src/data/siteContent.js'

const SITE = 'https://www.steamsterilizer.in'
const dist = 'dist'
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const first = (c) => (c.body?.[0] || c.blocks?.[0]?.text || '').replace(/[“”]/g, '').slice(0, 155).trim() + '…'
const routes = [
  ['/about-us/', 'About Us', 'About JB Brothers: company background, profile and achievements, as published by the company.'],
  ['/products/', 'Products', `Food processing machinery by JB Brothers: ${products.slice(0, 6).map((p) => p.name).join(', ')} and more.`],
  ['/industries/', 'Industries', 'Industries served by JB Brothers: Food Industry, Textile Industry, Fabrication and Chemical Vessel.'],
  ['/gallery/', 'Gallery', 'Photographs of JB Brothers food processing machinery: sterilizers, dryers, blenders and more.'],
  ['/our-clients/', 'Our Clients', 'A list of some of the valued clients of JB Brothers.'],
  ['/export/', 'Export', 'JB Brothers receives export enquiries from various parts of the world for sterilizers, fumigation machines, blenders, dryers and pumps.'],
  ['/contact/', 'Contact Us', 'Contact JB Brothers, 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad – 380 025, Gujarat, India.'],
  ['/feedback/', 'Feedback', 'Send feedback to JB Brothers.'],
  ...[['vision', 'vision'], ['mission', 'mission'], ['mds-desk', 'mdsDesk'], ['r-d', 'rd'], ['quality', 'quality'], ['management', 'management'], ['infrastructure', 'infrastructure'], ['network', 'network'], ['our-service', 'ourService']]
    .map(([s, k]) => [`/${s}/`, pages[k].title, pages[k].comingSoon ? `${pages[k].title} – JB Brothers. Details coming soon.` : first(pages[k])]),
  ...products.map((p) => [`/${p.slug}/`, p.name, p.summary ? `${p.name}: ${p.summary}` : `${p.name} by JB Brothers, Ahmedabad.`, p.images[0] && `/images/${p.images[0]}-800.webp`]),
  ...industries.map((i) => [`/industries/${i.slug}/`, i.name, `${i.name} – one of the industries served by JB Brothers.`]),
]
let n = 0
for (const [route, title, desc, img] of routes) {
  const full = `${title} | JB Brothers`
  const url = SITE + route
  // The hero-image preload only helps the home page; drop it from every other route's static HTML.
  let html = tpl.replace(/\s*<link rel="preload"[^>]*>/, '')
    .replace(/<title>.*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(desc)}" />\n    <link rel="canonical" href="${url}" />\n    <meta property="og:type" content="website" />\n    <meta property="og:site_name" content="JB Brothers" />\n    <meta property="og:title" content="${esc(full)}" />\n    <meta property="og:description" content="${esc(desc)}" />\n    <meta property="og:url" content="${url}" />\n    <meta property="og:image" content="${SITE}${img || '/images/2018_01_eto-1400.webp'}" />\n    <meta name="twitter:card" content="summary_large_image" />`)
  const out = path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html); n++
}
// Home: canonical + OG
const home = tpl.replace(/<meta name="description" content="([^"]*)" \/>/, (m, d) => `${m}\n    <link rel="canonical" href="${SITE}/" />\n    <meta property="og:type" content="website" />\n    <meta property="og:site_name" content="JB Brothers" />\n    <meta property="og:title" content="JB Brothers – Leading Food Processing Machinary Company" />\n    <meta property="og:description" content="${d}" />\n    <meta property="og:url" content="${SITE}/" />\n    <meta property="og:image" content="${SITE}/images/2018_01_eto-1400.webp" />\n    <meta name="twitter:card" content="summary_large_image" />`)
fs.writeFileSync(path.join(dist, 'index.html'), home)
// SPA fallback for unknown paths
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
console.log(`prerendered metadata for ${n + 1} routes`)
