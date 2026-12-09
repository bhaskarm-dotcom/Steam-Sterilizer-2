import { lazy, Suspense } from 'react'
import Seo from '../components/common/Seo'
import Hero from '../components/home/Hero'
import { seo } from '../data/siteContent'

const BelowFold = lazy(() => import('../components/home/BelowFold'))

export default function Home() {
  return (
    <>
      <Seo description={seo.home} path="/" />
      <Hero />
      {/* Below-the-fold sections load as a separate chunk; the fallback reserves height so the footer doesn't jump */}
      <Suspense fallback={<div className="min-h-[200vh]" aria-hidden="true" />}>
        <BelowFold />
      </Suspense>
    </>
  )
}
