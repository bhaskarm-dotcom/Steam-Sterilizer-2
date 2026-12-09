import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import AboutPreview from './AboutPreview'
import ProductSlider from './ProductSlider'
import IndustryGrid from './IndustryGrid'
import ManufacturingSection from './ManufacturingSection'
import WhyChoose from './WhyChoose'
import MDDesk from './MDDesk'
import ClientSection from './ClientSection'
import GalleryPreview from './GalleryPreview'
import RDExport from './RDExport'

/** Everything under the hero. Loaded as its own chunk so the first screen's JavaScript stays small. */
export default function BelowFold() {
  return (
    <>
      <AboutPreview />
      <section id="products" aria-label="Products" className="section-y bg-mist">
        <Container>
          <SectionHeading eyebrow="Our range" title="Products" intro="Every machine in the JB Brothers range." />
          <div className="mt-12"><ProductSlider /></div>
          <div className="mt-10 text-center"><Button to="/products/" variant="dark">View product catalogue</Button></div>
        </Container>
      </section>
      <IndustryGrid />
      <ManufacturingSection />
      <WhyChoose />
      <MDDesk />
      <ClientSection />
      <GalleryPreview />
      <RDExport />
    </>
  )
}
