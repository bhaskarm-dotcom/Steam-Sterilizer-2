import { lazy, Suspense } from 'react'
import Seo from '../components/common/Seo'
import Hero from '../components/home/Hero'
import { seo, company, SITE_URL } from '../data/siteContent'

const BelowFold = lazy(() => import('../components/home/BelowFold'))

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'JB Brothers',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road',
    addressLocality: 'Ahmedabad',
    postalCode: '380025',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  telephone: ['+91-79-22200977', '+91-9825009661', '+91-9909923992'],
  faxNumber: '+91-79-22200593',
  email: company.emailContact,
}

export default function Home() {
  return (
    <>
      <Seo description={seo.home} path="/" jsonLd={orgLd} />
      <Hero />
      {/* Below-the-fold sections load as a separate chunk; the fallback reserves height so the footer doesn't jump */}
      <Suspense fallback={<div className="min-h-[200vh]" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
    </>
  )
}
