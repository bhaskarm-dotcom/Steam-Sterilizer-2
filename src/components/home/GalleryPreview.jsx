import { gallery } from '../../data/gallery'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import GalleryGrid from '../common/GalleryGrid'

export default function GalleryPreview() {
  return (
    <section aria-label="Gallery" className="section-y">
      <Container>
        <SectionHeading eyebrow="Photographs" title="The Gallery" />
        <div className="mt-12"><GalleryGrid items={gallery} limit={6} /></div>
        <div className="mt-10 text-center"><Button to="/gallery/" variant="dark">View All Gallery</Button></div>
      </Container>
    </section>
  )
}
