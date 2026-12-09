import { products } from '../../data/products'
import ProductCard from './ProductCard'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

export default function RelatedProducts({ product }) {
  const same = products.filter((p) => p.group === product.group && p.slug !== product.slug)
  const rest = products.filter((p) => p.group !== product.group)
  const list = [...same, ...rest].slice(0, 4)
  return (
    <section aria-label="Related products" className="section-y bg-mist">
      <Container>
        <SectionHeading title="Related products" />
        <ul className="mt-10 grid gap-5 xs:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => <li key={p.slug}><ProductCard product={p} index={products.indexOf(p)} /></li>)}
        </ul>
      </Container>
    </section>
  )
}
