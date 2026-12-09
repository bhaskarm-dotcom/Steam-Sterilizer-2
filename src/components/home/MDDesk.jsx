import { pages } from '../../data/siteContent'
import Container from '../common/Container'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import ScrollWords from '../common/ScrollWords'

export default function MDDesk() {
  const [lead, ...rest] = pages.mdsDesk.body
  return (
    <section aria-labelledby="md-h" className="on-dark section-y bg-ink-3 text-white relative overflow-hidden">
      <span className="absolute -top-10 left-2 font-display font-extrabold text-[16rem] leading-none text-amber/10 select-none" aria-hidden="true">“</span>
      <Container className="relative grid lg:grid-cols-12 gap-10">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-amber mb-3">From the promoter</p>
          <h2 id="md-h" className="h-section !text-white">MD’s Desk</h2>
          <span className="rule-amber mt-5" aria-hidden="true" />
        </Reveal>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <blockquote>
            <ScrollWords text={lead} className="font-display font-semibold text-2xl md:text-3xl leading-snug text-white" />
          </blockquote>
          <div className="mt-8 grid md:grid-cols-2 gap-8 text-[#d0d0d0]">{rest.map((t) => <p key={t}>{t}</p>)}</div>
          <Button to="/mds-desk/" variant="outline" className="mt-9">Read the full message</Button>
        </Reveal>
      </Container>
    </section>
  )
}
