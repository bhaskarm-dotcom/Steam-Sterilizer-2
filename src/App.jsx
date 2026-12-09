import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import PageTransition from './components/layout/PageTransition'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import { products } from './data/products'
import useSpotlight from './hooks/useSpotlight'

// Route-level code splitting (Home + product detail stay in the main chunk: they are the entry paths)
const About = lazy(() => import('./pages/About'))
const Products = lazy(() => import('./pages/Products'))
const Industries = lazy(() => import('./pages/Industries'))
const IndustryDetail = lazy(() => import('./pages/IndustryDetail'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Clients = lazy(() => import('./pages/Clients'))
const ContentPage = lazy(() => import('./pages/ContentPage'))
const Export = lazy(() => import('./pages/Export'))
const Contact = lazy(() => import('./pages/Contact'))
const Feedback = lazy(() => import('./pages/Feedback'))
const NotFound = lazy(() => import('./pages/NotFound'))

// Existing flat product URLs (e.g. /batch-steam-sterilizer-2/) are preserved exactly.
const productRoutes = products.map((p) => <Route key={p.slug} path={`/${p.slug}`} element={<ProductDetails product={p} />} />)

export default function App() {
  const { pathname } = useLocation()
  useSpotlight()
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageTransition key={pathname}>
          <Suspense fallback={<div className="min-h-[100vh]" aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/products" element={<Products />} />
              {productRoutes}
              <Route path="/industries" element={<Industries />} />
              <Route path="/industries/:slug" element={<IndustryDetail />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/our-clients" element={<Clients />} />
              <Route path="/export" element={<Export />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/feedback" element={<Feedback />} />
              {['vision', 'mission', 'mds-desk', 'r-d', 'quality', 'management', 'infrastructure', 'network', 'our-service'].map((s) => (
                <Route key={s} path={`/${s}`} element={<ContentPage slug={s} />} />
              ))}
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>
      <Footer />
    </>
  )
}
