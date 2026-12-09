import { Clock } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import { pages } from '../data/siteContent'

const map = { vision: 'vision', mission: 'mission', 'mds-desk': 'mdsDesk', 'r-d': 'rd', quality: 'quality', management: 'management', infrastructure: 'infrastructure', network: 'network', 'our-service': 'ourService' }

export default function ContentPage({ slug }) {
  const c = pages[map[slug]]
  const first = c.body?.[0] || c.blocks?.[0]?.text || ''
  const desc = c.comingSoon ? `${c.title} – JB Brothers, food processing machinery, Ahmedabad. Details coming soon.` : first.replace(/[“”]/g, '').slice(0, 155).trim() + '…'
  return (
    <>
      <Seo title={c.title} path={`/${slug}/`} description={desc} />
      <PageHeader title={c.title} crumbs={[{ label: c.title }]} />
      <section className="section-y"><Container className="grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-8">
          {c.comingSoon && (
            <div className="border border-line border-l-4 border-l-amber p-8 bg-mist flex gap-4"><Clock className="shrink-0 text-ink" aria-hidden="true" /><div><h2 className="font-display font-bold text-xl">Coming soon</h2><p className="mt-2 text-text-muted">This section of our website is being prepared. Please contact us for more information.</p></div></div>
          )}
          {c.body && <div className="prose-jb text-lg">{c.body.map((t) => <p key={t}>{t}</p>)}</div>}
          {c.blocks && c.blocks.map((b) => (<div key={b.heading} className="mb-10 prose-jb"><h2 className="font-display font-bold text-2xl mb-3">{b.heading.replace(/:$/, '')}</h2><p className="text-lg">{b.text}</p></div>))}
        </Reveal>
        <aside className="lg:col-span-4" aria-label="Related links"><div className="bg-ink on-dark text-white p-7 border-t-4 border-amber">
          <h2 className="font-display font-bold text-lg !text-white">Talk to JB Brothers</h2><p className="mt-3 text-[#d0d0d0] text-sm">Questions about our machines or your requirement?</p>
          <Button to="/contact/" className="mt-5 w-full">Contact Us</Button>
        </div></aside>
      </Container></section>
    </>
  )
}
