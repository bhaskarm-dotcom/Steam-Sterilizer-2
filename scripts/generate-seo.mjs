// Generates public/sitemap.xml from the route list (products come from src/data/products.js). Run via `npm run seo`.
import fs from 'node:fs'
import { products } from '../src/data/products.js'
import { industries } from '../src/data/industries.js'

const SITE = 'https://www.steamsterilizer.in'
const staticPaths = ['/', '/about-us/', '/products/', '/industries/', '/management/', '/quality/', '/export/', '/infrastructure/', '/mission/', '/network/', '/vision/', '/mds-desk/', '/r-d/', '/our-clients/', '/gallery/', '/our-service/', '/feedback/', '/contact/']
const paths = [...staticPaths, ...products.map((p) => `/${p.slug}/`), ...industries.map((i) => `/industries/${i.slug}/`)]
const today = new Date().toISOString().slice(0, 10)
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 3 ? '0.6' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync('public/sitemap.xml', xml)
console.log(paths.length, 'URLs written to public/sitemap.xml')
