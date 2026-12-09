import { products } from '../../data/products'
import { clientList } from '../../data/clients'
import { pages } from '../../data/siteContent'
import Container from '../common/Container'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import Counter from '../common/Counter'
import Picture from '../common/Picture'
import ImageReveal from '../common/ImageReveal'

// Only figures that can be read directly from the live site.
const stats = [
  { to: products.filter((p) => !p.comingSoon).length, label: 'machines with published details', src: 'Products' },
  { to: clientList.length, label: 'client references listed', src: 'Our Clients page' },
  { to: 3000, suffix: ' kg', label: 'largest batch capacity (Batch Steam Sterilizer)', src: 'Batch Steam Sterilizer' },
]

export default function AboutPreview() {
  return (
    <section aria-labelledby="about-h" className="section-y">
      <Container className="grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-5 relative">
          <div className="absolute -top-4 -left-4 w-1/2 h-1/2 border-t-4 border-l-4 border-amber" aria-hidden="true" />
          <ImageReveal><Picture name="2018_01_batch-steam-sterilizer" alt="Batch steam sterilizer loaded with product trays" sizes="(min-width:1024px) 40vw, 100vw" className="w-full aspect-[5/4] object-cover" /></ImageReveal>
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow mb-3">About the company</p>
            <h2 id="about-h" className="h-section">JB Food Processing Machinery</h2>
            <span className="rule-amber mt-5" aria-hidden="true" />
            <div className="prose-jb mt-6 text-text-muted">{pages.vision.body.map((t) => <p key={t}>{t}</p>)}</div>
            <div className="mt-8 flex gap-3 flex-wrap"><Button to="/about-us/" variant="dark">Read More<span className="sr-only"> about JB Brothers</span></Button><Button to="/vision/" variant="outline-dark">Our Vision</Button></div>
          </Reveal>
          <dl className="mt-12 grid xs:grid-cols-3 gap-px bg-line border border-line">
            {stats.map((s) => (
              <div key={s.label} className="bg-white p-5">
                <dd className="font-display font-extrabold text-4xl text-ink tabular-nums"><Counter to={s.to} suffix={s.suffix} /></dd>
                <dt className="text-sm text-text-muted mt-1 leading-snug">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
