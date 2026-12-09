import { SITE_URL, company } from './siteContent.js'

// Structured data (schema.org JSON-LD). Only facts already published on the live site are used.
export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'JB Brothers',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: 'Food processing machinery manufacturer in Ahmedabad, Gujarat, India: steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders and dryers.',
  address: { '@type': 'PostalAddress', streetAddress: '432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road', addressLocality: 'Ahmedabad', postalCode: '380025', addressRegion: 'Gujarat', addressCountry: 'IN' },
  telephone: ['+91-79-22200977', '+91-9825009661', '+91-9909923992'],
  faxNumber: '+91-79-22200593',
  email: [company.emailContact, company.emailFooter],
  areaServed: ['IN', 'Europe', 'Africa', 'Russia', 'Asia'], // from the Export page
}

export const websiteLd = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'JB Brothers', url: SITE_URL, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#organization` } }

export const productLd = (p) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: p.name,
  brand: { '@type': 'Brand', name: 'JB Brothers' },
  manufacturer: { '@id': `${SITE_URL}/#organization` },
  ...(p.summary ? { description: p.summary } : {}),
  ...(p.images[0] ? { image: `${SITE_URL}/images/${p.images[0]}-800.webp` } : {}),
  url: `${SITE_URL}/${p.slug}/`,
})
