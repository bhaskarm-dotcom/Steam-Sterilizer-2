import { Link } from 'react-router-dom'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Picture from '../common/Picture'

// Each capability below is lifted from a published product page or the Quality page (source shown in the link).
const caps = [
  { text: 'Contact parts in S.S. 304 / 316 stainless steel', src: 'Cone Mixuture', to: '/cone-mixuture/' },
  { text: 'PLC-based controls with F0 value print-out', src: 'Retort Steam Sterilizer', to: '/retort-steam-sterilizer/' },
  { text: 'Pressure vessels designed for 40 PSIG', src: 'Continuous Steam Sterilizer With Dryer', to: '/continuous-steam-sterilizer-with-dryer/' },
  { text: 'Batch capacities from 500 Kg to 3000 Kg per batch', src: 'Batch Steam Sterilizer', to: '/batch-steam-sterilizer-2/' },
  { text: 'Computerized controls with data saver', src: 'Semi Continues Steam Sterllizer', to: '/semi-continues-steam-sterllizer/' },
  { text: 'Computer aided machineries and our own testing laboratories', src: 'Quality', to: '/quality/' },
]

export default function ManufacturingSection() {
  return (
    <section aria-label="Manufacturing capabilities" className="section-y bg-mist">
      <Container>
        <SectionHeading eyebrow="Manufacturing" title="Manufacturing capabilities" intro="Drawn from our published product specifications and quality policy." />
        {/* Both columns stretch to the same height: list rows share the left; the main photo flexes on the right */}
        <div className="mt-10 grid lg:grid-cols-12 gap-6 items-stretch">
          <ul className="lg:col-span-6 grid bg-white border border-line divide-y divide-line" style={{ gridTemplateRows: `repeat(${caps.length}, 1fr)` }}>
            {caps.map((c, i) => (
              <Reveal as="li" key={c.text} delay={i * 0.05} className="flex gap-4 p-4 sm:p-5 items-center">
                <span className="font-display font-extrabold text-ink tabular-nums w-7 shrink-0 self-start pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex flex-col items-start gap-2 flex-1">
                  <span className="font-semibold text-ink">{c.text}</span>
                  <Link to={c.to} className="link-btn !py-1.5 !text-xs">{c.src}</Link>
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal className="lg:col-span-6 flex flex-col gap-4" delay={0.1}>
            <div className="relative flex-1 min-h-[16rem] bg-white border border-line">
              <Picture name="2018_01_batch-steam-sterilizer-1" alt="Batch steam sterilizer with computer control console" sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0 w-full h-full object-contain p-4" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-line h-40 sm:h-48"><Picture name="2018_01_semi-continuous-steam-sterilizer" alt="Semi continuous steam sterilizer installation" sizes="(min-width:1024px) 22vw, 50vw" className="w-full h-full object-cover object-top" /></div>
              <div className="bg-white border border-line h-40 sm:h-48 p-2"><Picture name="2018_02_batch-steam-sterilizer-plan" alt="Plan drawing of a batch steam sterilizer installation with sterile and non-sterile rooms" sizes="(min-width:1024px) 22vw, 50vw" className="w-full h-full object-contain" /></div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
