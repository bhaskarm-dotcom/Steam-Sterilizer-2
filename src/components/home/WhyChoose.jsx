import { Link } from 'react-router-dom'
import { ShieldCheck, FlaskConical, Lightbulb, Globe2, ClipboardCheck, Users } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'

// Each strength is paraphrased from the named existing page (no new claims).
const items = [
  { Icon: ShieldCheck, title: 'International standards', text: 'Quality objective: supply only products that meet customer requirements as per international standards of performance, quality and reliability.', to: '/quality/', src: 'Quality' },
  { Icon: FlaskConical, title: 'Own testing laboratories', text: 'Testing laboratories help hold performance to the prescribed standards.', to: '/quality/', src: 'Quality' },
  { Icon: ClipboardCheck, title: 'Total Quality Management', text: 'A Total Quality Management programme is maintained to keep client product and quality requirements.', to: '/management/', src: 'Management' },
  { Icon: Lightbulb, title: 'Constant R & D', text: 'Continuous research and development has led to new products and improvements to existing ones.', to: '/r-d/', src: 'R & D' },
  { Icon: Globe2, title: 'Export focus', text: 'Export enquiries come from various parts of the world; focus markets include Europe, Africa, Russia and other Asian countries.', to: '/export/', src: 'Export' },
  { Icon: Users, title: 'Experienced people', text: 'Talented and experienced people keep a constant watch on product and quality at each level of manufacturing.', to: '/quality/', src: 'Quality' },
]

export default function WhyChoose() {
  return (
    <section aria-label="Why choose us" className="section-y">
      <Container>
        <SectionHeading eyebrow="Why JB Brothers" title="Why choose us" />
        <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ Icon, title, text, to, src }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 0.07} className="border border-line p-6 border-t-4 border-t-amber bg-white flex flex-col spotlight">
              <Icon size={30} className="text-ink" aria-hidden="true" strokeWidth={1.75} />
              <h3 className="h-card mt-4">{title}</h3>
              <p className="mt-2 text-[0.9375rem] text-text-muted">{text}</p>
              <div className="mt-auto pt-5"><Link to={to} className="link-btn">{src}</Link></div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
