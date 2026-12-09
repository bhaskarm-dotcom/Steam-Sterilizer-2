import { pages } from '../../data/siteContent'
import Container from '../common/Container'
import Reveal from '../common/Reveal'
import Button from '../common/Button'

export default function RDExport() {
  return (
    <section aria-label="R and D, and Export" className="section-y bg-mist">
      <Container className="grid md:grid-cols-2 gap-6">
        {[
          { id: 'rd', eyebrow: 'Innovation', title: pages.rd.title, text: pages.rd.body[0], to: '/r-d/' },
          { id: 'ex', eyebrow: 'Global reach', title: pages.export.title, text: pages.export.body[0], to: '/export/' },
        ].map((b, i) => (
          <Reveal key={b.id} delay={i * 0.1} className="bg-white border border-line border-t-4 border-t-amber p-7 md:p-9 flex flex-col">
            <p className="eyebrow mb-3 text-text-muted">{b.eyebrow}</p>
            <h2 className="h-section">{b.title}</h2>
            <p className="mt-5 text-text-muted line-clamp-6">{b.text}</p>
            <div className="mt-auto pt-7"><Button to={b.to} variant="dark">Read More<span className="sr-only"> about {b.title}</span></Button></div>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
