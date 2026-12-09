import { clientLogos } from '../../data/clients'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import LogoLoop from '../common/LogoLoop'

export default function ClientSection() {
  return (
    <section aria-label="Our clients" className="section-y bg-mist overflow-hidden">
      <Container><SectionHeading eyebrow="Trusted by" title="Our Clients" /></Container>
      <div className="mt-12"><LogoLoop logos={clientLogos} /></div>
      <Container><div className="mt-6 text-center"><Button to="/our-clients/" variant="dark">View full client list</Button></div></Container>
    </section>
  )
}
