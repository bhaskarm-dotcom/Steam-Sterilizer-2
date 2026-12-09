import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import ProductGrid from '../components/home/ProductGrid'
import Button from '../components/common/Button'
import { products } from '../data/products'

export default function Products() {
  return (
    <>
      <Seo title="Products" path="/products/" description={`Food processing machinery by JB Brothers: ${products.slice(0, 6).map((p) => p.name).join(', ')} and more.`} />
      <PageHeader title="Products" eyebrow="Our range" crumbs={[{ label: 'Products' }]}>Steam sterilizers, fumigation machines, blenders, dryers and food processing equipment.</PageHeader>
      <section className="section-y bg-mist"><Container><h2 className="sr-only">All products</h2><ProductGrid />
        <div className="mt-12 bg-white border border-line border-l-4 border-l-amber p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display font-semibold text-lg">Can’t find what you need? Tell us your requirement.</p><Button to="/contact/" variant="dark">Contact Us</Button>
        </div></Container></section>
    </>
  )
}
