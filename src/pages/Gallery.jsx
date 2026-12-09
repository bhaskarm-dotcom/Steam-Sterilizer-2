import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import GalleryGrid from '../components/common/GalleryGrid'
import { gallery } from '../data/gallery'

export default function Gallery() {
  return (
    <>
      <Seo title="Gallery" path="/gallery/" description="Photographs of JB Brothers food processing machinery: sterilizers, dryers, blenders and more." />
      <PageHeader title="Gallery" eyebrow="Photographs" crumbs={[{ label: 'Gallery' }]} />
      <section className="section-y"><Container><GalleryGrid items={gallery} /></Container></section>
    </>
  )
}
