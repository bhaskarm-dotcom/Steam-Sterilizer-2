import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { industries } from '../../data/industries'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Picture from '../common/Picture'

export default function IndustryGrid({ headingAs = 'h2' }) {
  return (
    <section aria-label="Industries" className="on-dark section-y bg-ink text-white">
      <Container>
        <SectionHeading eyebrow="What we do" title="Industries" tone="dark" as={headingAs} />
        <ul className="mt-12 grid xs:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={i * 0.08} className="bg-ink">
              <Link to={`/industries/${ind.slug}/`} className="group spotlight block h-full min-h-72 p-6 overflow-hidden transition-colors">
                {ind.photo && <Picture name={ind.photo} alt="" sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-35 group-focus-visible:opacity-35 group-hover:scale-100 transition-[opacity,transform] duration-700" />}
                <span className="relative flex flex-col h-full">
                  <span className="font-display font-extrabold text-amber/90 text-sm tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <Picture name={ind.icon} alt="" className="size-14 mt-6" />
                  <span className="font-display font-bold text-xl mt-6">{ind.name}</span>
                  <span className="mt-auto pt-8 inline-flex items-center gap-2 text-sm font-semibold text-amber">Learn more <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
