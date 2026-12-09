// Post-build static rendering. For every route this writes dist/<route>/index.html containing:
//  - route-specific <title>, description, canonical and Open Graph tags
//  - JSON-LD structured data (Organization + WebSite everywhere, Product on product pages)
//  - the fully rendered page body (so crawlers and AI engines that do not run JavaScript still get the content)
// The browser then hydrates this markup (src/main.jsx). Also generates llms.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { products } from '../src/data/products.js'
import { industries } from '../src/data/industries.js'
import { pages, SITE_URL as SITE } from '../src/data/siteContent.js'
import { organizationLd, websiteLd, productLd } from '../src/data/schema.js'
import { productDescription, industryDescription } from '../src/data/seoMeta.js'

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const dist = 'dist'
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`
const first = (c) => (c.body?.[0] || c.blocks?.[0]?.text || '').replace(/[“”]/g, '').slice(0, 155).trim() + '…'
// React's static output stores each suspended (lazy) section in a hidden <div> and swaps it in with a script.
// Inline those sections instead, as completed boundaries (<!--$-->…<!--/$-->), so the content is plain visible HTML
// for crawlers without JavaScript and hydrates cleanly.
function inlineBoundaries(html) {
  const segments = {}
  html = html.replace(/<div hidden id="S:(\d+)">([\s\S]*?)<\/div><script>[\s\S]*?\$RC\("B:\1","S:\1"\)<\/script>/g, (_, id, content) => { segments[id] = content; return '' })
  let guard = 0
  while (/<template id="B:\d+"><\/template>/.test(html) && guard++ < 20) {
    html = html.replace(/<!--\$\?--><template id="B:(\d+)"><\/template>[\s\S]*?<!--\/\$-->/g, (m, id) => (segments[id] !== undefined ? `<!--$-->${segments[id]}<!--/$-->` : m))
  }
  html = html.replace(/<script>requestAnimationFrame\(function\(\)\{\$RT=performance\.now\(\)\}\);<\/script>/g, '') // React streaming timer, not needed (and blocked by a strict CSP)
  if (/<template id="B:|\$RC\(/.test(html)) throw new Error('prerender: unresolved Suspense boundary left in static HTML')
  return html
}

// Preload the two latin web-font files used above the fold so text does not re-render when they arrive late.
const fontPreloads = fs.readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(montserrat|mulish)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`)
const DEFAULT_IMG = '/images/2018_01_eto-1400.webp'

const routes = [
  ['/about-us/', 'About Us', 'About JB Brothers: company background, profile and achievements, as published by the company.'],
  ['/products/', 'Products', 'All 21 food processing machines by JB Brothers, Ahmedabad: steam sterilizers, ETO sterilizer, fumigation machine, blenders, dryers and more.'],
  ['/industries/', 'Industries', 'Industries served by JB Brothers: Food Industry, Textile Industry, Fabrication and Chemical Vessel.'],
  ['/gallery/', 'Gallery', 'Photographs of JB Brothers food processing machinery: sterilizers, dryers, blenders and more.'],
  ['/our-clients/', 'Our Clients', 'Some of the valued clients of JB Brothers: spice and food companies and 105 textile mills across India, with their cities.'],
  ['/export/', 'Export', 'JB Brothers receives export enquiries from various parts of the world for sterilizers, fumigation machines, blenders, dryers and pumps.'],
  ['/contact/', 'Contact Us', 'Contact JB Brothers, 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad – 380 025, Gujarat, India.'],
  ['/feedback/', 'Feedback', 'Send feedback or comments to JB Brothers, food processing machinery manufacturer in Ahmedabad, India.'],
  ...[['vision', 'vision'], ['mission', 'mission'], ['mds-desk', 'mdsDesk'], ['r-d', 'rd'], ['quality', 'quality'], ['management', 'management'], ['infrastructure', 'infrastructure'], ['network', 'network'], ['our-service', 'ourService']]
    .map(([s, k]) => [`/${s}/`, pages[k].title, pages[k].comingSoon ? `${pages[k].title} – JB Brothers, food processing machinery, Ahmedabad. Details coming soon.` : first(pages[k])]),
  ...products.map((p) => [`/${p.slug}/`, p.name, productDescription(p), p.images[0] && `/images/${p.images[0]}-800.webp`, [productLd(p)]]),
  ...industries.map((i) => [`/industries/${i.slug}/`, i.name, industryDescription(i)]),
]

const base = [ld(organizationLd), ld(websiteLd)]
const headTags = ({ full, desc, url, img }) => `<meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="JB Brothers" />
    <meta property="og:title" content="${esc(full)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}${img || DEFAULT_IMG}" />
    <meta name="twitter:card" content="summary_large_image" />`

async function build({ route, title, desc, img, extra = [], keepPreload = false }) {
  const full = title ? `${title} | JB Brothers` : 'JB Brothers – Leading Food Processing Machinary Company'
  const url = SITE + route
  const body = inlineBoundaries(await render(route))
  let html = keepPreload ? tpl : tpl.replace(/\s*<link rel="preload"[^>]*>/, '') // hero preload only helps the home page
  html = html
    .replace(/<title>.*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, headTags({ full, desc, url, img }))
    .replace('</head>', `    ${[...fontPreloads, ...base, ...extra.map(ld)].join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  return html
}

// Warm-up pass: React's lazy() components only render inline once their chunks have resolved, so render every
// route once and discard the result before writing the real output.
for (const [route] of [['/'], ...routes]) await render(route)

let n = 0
for (const [route, title, desc, img, extra] of routes) {
  const out = path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, await build({ route, title, desc, img, extra })); n++
}
const homeDesc = tpl.match(/<meta name="description" content="([^"]*)"/)[1]
fs.writeFileSync(path.join(dist, 'index.html'), await build({ route: '/', title: '', desc: homeDesc, keepPreload: true })); n++
// Real 404 page (served by the host with a 404 status): the "Page not found" content, noindex, no canonical.
const notFound = (await build({ route: '/page-not-found/', title: 'Page not found', desc: 'The page you are looking for could not be found.' }))
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace('<meta property="og:type"', '<meta name="robots" content="noindex" />\n    <meta property="og:type"')
fs.writeFileSync(path.join(dist, '404.html'), notFound)

// llms.txt: a plain-language map of the site for AI assistants (llmstxt.org convention). Facts come from the site's own data.
const list = (arr) => arr.join('\n')
fs.writeFileSync(path.join(dist, 'llms.txt'), `# JB Brothers

> Food processing machinery manufacturer in Ahmedabad, Gujarat, India. Steam sterilizers (batch, continuous, semi-continuous, retort), ETO sterilizers, MBR fumigation machines, blenders, dryers, pumps and other food processing equipment. Exports to Europe, Africa, Russia and other Asian countries.

Address: 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad - 380 025, Gujarat, India. Phone: +91-79-22200977, mobile +91-9825009661 / 9909923992.

## Products
${list(products.map((p) => `- [${p.name}](${SITE}/${p.slug}/)${p.summary ? `: ${p.summary}` : ''}`))}

## Company
- [About Us](${SITE}/about-us/)
- [Vision](${SITE}/vision/), [Mission](${SITE}/mission/), [Quality](${SITE}/quality/), [Management](${SITE}/management/), [R & D](${SITE}/r-d/), [Export](${SITE}/export/)
- [Our Clients](${SITE}/our-clients/)
- [Industries](${SITE}/industries/)
- [Contact](${SITE}/contact/)
`)
console.log(`prerendered ${n} routes (content + metadata + JSON-LD) and wrote llms.txt`)
