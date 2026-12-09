import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import Picture from '../components/common/Picture'
import { industries } from '../data/industries'

export default function Industries() {
  return (
    <>
      <Seo title="Industries" path="/industries/" description="Industries served by JB Brothers: Food Industry, Textile Industry, Fabrication and Chemical Vessel." />
      <PageHeader title="Industries" eyebrow="What we do" crumbs={[{ label: 'Industries' }]} />
      <section className="section-y"><Container>
        <ul className="grid sm:grid-cols-2 gap-6">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={(i % 2) * 0.08}>
              <Link to={`/industries/${ind.slug}/`} className="card spotlight group flex gap-4 sm:gap-6 p-4 sm:p-6 h-full items-center min-w-0">
                <span className="size-16 sm:size-20 shrink-0 bg-ink grid place-items-center">{ind.icon && <Picture name={ind.icon} alt="" className="size-10" />}</span>
                <span className="min-w-0"><span className="eyebrow text-text-muted block">{String(i + 1).padStart(2, '0')}</span><span className="font-display font-bold text-xl text-ink">{ind.name}</span></span>
                <ArrowRight className="ml-auto shrink-0 text-ink transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container></section>
    </>
  )
}
