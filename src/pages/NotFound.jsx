import Seo from '../components/common/Seo'
import Container from '../components/common/Container'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex />
      <section className="section-y"><Container className="text-center max-w-xl">
        <p className="eyebrow text-text-muted">Error 404</p><h1 className="h-display mt-3">Page not found</h1>
        <p className="mt-5 text-text-muted">The page you are looking for may have moved. Try our product range or contact us.</p>
        <div className="mt-8 flex justify-center gap-3 flex-wrap"><Button to="/">Home</Button><Button to="/products/" variant="outline-dark">Products</Button></div>
      </Container></section>
    </>
  )
}
