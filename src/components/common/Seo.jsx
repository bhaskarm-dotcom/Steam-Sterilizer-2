import { useEffect } from 'react'
import { SITE_URL } from '../../data/siteContent'

const DEFAULT_TITLE = 'JB Brothers – Leading Food Processing Machinary Company'

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) { el = document.createElement(create); document.head.appendChild(el) }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
}

/**
 * Per-route head management. Updates the tags that scripts/prerender-meta.mjs already stamped into the static HTML,
 * so there are never duplicates. Canonical URLs keep the live site's trailing-slash convention.
 */
export default function Seo({ title, description, path = '/', image = '/images/2018_01_eto-1400.webp', jsonLd, noindex = false }) {
  const url = `${SITE_URL}${path}`
  const fullTitle = title ? `${title} | JB Brothers` : DEFAULT_TITLE
  const ld = jsonLd ? JSON.stringify(jsonLd) : ''
  useEffect(() => {
    document.title = fullTitle
    if (description) upsert('meta[name="description"]', 'meta', { name: 'description', content: description })
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
    const og = { 'og:type': 'website', 'og:site_name': 'JB Brothers', 'og:title': fullTitle, 'og:url': url, 'og:image': `${SITE_URL}${image}` }
    if (description) og['og:description'] = description
    Object.entries(og).forEach(([p, c]) => upsert(`meta[property="${p}"]`, 'meta', { property: p, content: c }))
    upsert('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: 'summary_large_image' })
    let robots = document.head.querySelector('meta[name="robots"]')
    if (noindex) upsert('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' })
    else robots?.remove()
    const s = document.createElement('script')
    if (ld) { s.type = 'application/ld+json'; s.dataset.seo = ''; s.textContent = ld; document.head.appendChild(s) }
    return () => { s.remove() }
  }, [fullTitle, description, url, image, ld, noindex])
  return null
}
