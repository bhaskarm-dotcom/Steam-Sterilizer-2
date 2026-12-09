import { Check, MessageSquareQuote, Phone } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import Reveal from '../components/common/Reveal'
import Picture from '../components/common/Picture'
import ProductGallery from '../components/products/ProductGallery'
import ProductSpecifications from '../components/products/ProductSpecifications'
import RelatedProducts from '../components/products/RelatedProducts'
import { partition, parseLine } from '../utils/specs'
import { productGroups } from '../data/products'
import { company, SITE_URL } from '../data/siteContent'

const H3 = ({ children, id }) => (<h2 id={id} className="font-display font-bold text-xl md:text-2xl text-ink mb-5 flex items-center gap-3"><span className="w-1.5 h-6 bg-amber" aria-hidden="true" />{children}</h2>)

export default function ProductDetails({ product: p }) {
  const { specs, features, ordered } = partition(p.items, p.ordered)
  const notes = (p.notes || []).map(parseLine)
  const group = productGroups.find((g) => g.id === p.group)
  const desc = p.summary ? `${p.name}: ${p.summary}` : `${p.name} by JB Brothers, Ahmedabad.`
  const ld = !p.comingSoon && {
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: 'JB Brothers' },
    description: p.summary || undefined, image: p.images[0] ? `${SITE_URL}/images/${p.images[0]}-800.webp` : undefined, url: `${SITE_URL}/${p.slug}/`,
  }
  const enquiry = `/contact/?product=${encodeURIComponent(p.name)}`
  return (
    <>
      <Seo title={p.name} description={desc} path={`/${p.slug}/`} image={p.images[0] ? `/images/${p.images[0]}-800.webp` : undefined} jsonLd={ld || undefined} />
      <PageHeader title={p.name} eyebrow={group?.label} crumbs={[{ label: 'Products', to: '/products/' }, { label: p.name }]} />

      <section aria-label="Product overview" className="section-y">
        <Container className="grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-6">
            {p.images.length ? <ProductGallery name={p.name} images={p.images} /> : (
              <Picture priority name="placeholder-logo" alt={`${p.name}: product photograph coming soon (JB Brothers logo placeholder)`} sizes="(min-width:1024px) 50vw, 100vw" className="w-full aspect-[4/3] object-cover border border-line" />
            )}
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow text-text-muted">Overview</p>
            {p.comingSoon ? (
              <>
                <h2 className="h-section mt-2">Details coming soon</h2>
                <p className="mt-5 text-lg text-text-muted prose-jb">Full details for the {p.name} are being prepared. Please contact us for information about this machine.</p>
              </>
            ) : (
              <>
                {p.summary && <p className="mt-3 font-display font-semibold text-xl leading-snug text-ink">{p.summary}</p>}
                {notes.length > 0 && <div className="mt-5 space-y-2 text-text-muted prose-jb">{notes.map((n, i) => <p key={i}>{n.type === 'spec' ? <><strong className="text-ink">{n.key}:</strong> {n.value}</> : n.type === 'head' ? <strong className="text-ink">{n.text}</strong> : n.text}</p>)}</div>}
                {specs?.length > 0 && (
                  <dl className={`mt-6 grid gap-px bg-line border border-line ${specs.length > 1 ? 'xs:grid-cols-2' : ''}`}>
                    {specs.slice(0, 2).map((s) => (<div key={s.key} className="bg-white p-4"><dt className="eyebrow text-text-muted !text-[0.68rem]">{s.key}</dt><dd className="mt-1 font-semibold text-ink text-sm">{s.value}</dd></div>))}
                  </dl>
                )}
              </>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={enquiry}><MessageSquareQuote size={16} aria-hidden="true" /> Request an Enquiry</Button>
              <Button href={`tel:${company.mobiles[0].href}`} variant="outline-dark"><Phone size={16} aria-hidden="true" /> {company.mobiles[0].label}</Button>
            </div>
          </div>
        </Container>
      </section>

      {!p.comingSoon && (
        <section aria-label="Product details" className="pb-16 md:pb-24">
          <Container className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-14">
              {(ordered || specs?.length > 0) && (
                <Reveal><H3>Technical specifications</H3><ProductSpecifications specs={specs} ordered={ordered} /></Reveal>
              )}
              {features?.length > 0 && (
                <Reveal>
                  <H3>Features</H3>
                  <ul className="grid gap-3">
                    {features.filter((f) => f !== p.summary).map((f) => (<li key={f} className="flex gap-3"><Check size={20} className="shrink-0 mt-0.5 text-ink" strokeWidth={3} aria-hidden="true" /><span>{f}</span></li>))}
                  </ul>
                </Reveal>
              )}
              {p.flowSteps && (
                <Reveal>
                  <H3>Sterilizer flow diagram</H3>
                  <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 list-decimal pl-6 marker:font-bold marker:text-ink">{p.flowSteps.map((s) => <li key={s}>{s}</li>)}</ol>
                </Reveal>
              )}
              {p.video && (
                <Reveal>
                  <H3>Video</H3>
                  <video controls preload="none" className="w-full bg-ink" aria-label={`${p.name} video`}><source src={p.video} type="video/mp4" />Your browser does not support embedded video.</video>
                </Reveal>
              )}
            </div>
            <aside className="lg:col-span-5 space-y-10" aria-label="Applications and drawings">
              {p.applications && (
                <Reveal className="bg-mist border-l-4 border-amber p-6">
                  <h2 className="font-display font-bold text-lg mb-4">Applications</h2>
                  <ul className="space-y-2">{p.applications.map((a) => <li key={a} className="flex gap-3"><Check size={18} className="shrink-0 mt-1 text-ink" strokeWidth={3} aria-hidden="true" />{a}</li>)}</ul>
                  <p className="text-xs text-text-muted mt-4">As stated on the original product page.</p>
                </Reveal>
              )}
              {p.diagrams.length > 0 && (
                <Reveal>
                  <h2 className="font-display font-bold text-lg mb-4">Diagrams</h2>
                  <div className="grid gap-4">{p.diagrams.map((d) => <div key={d} className="bg-white border border-line p-3"><Picture name={d} alt={`${p.name} diagram`} sizes="(min-width:1024px) 40vw, 100vw" className="w-full max-h-[34rem] object-contain" /></div>)}</div>
                </Reveal>
              )}
            </aside>
          </Container>
        </section>
      )}

      <section aria-label="Enquiry" className="on-dark bg-ink text-white py-14">
        <Container className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div><h2 className="h-section !text-white">Interested in the {p.name}?</h2><p className="mt-2 text-[#d0d0d0]">Tell us your requirement and we will get back to you.</p></div>
          <Button to={enquiry}>Request an Enquiry</Button>
        </Container>
      </section>
      <RelatedProducts product={p} />
    </>
  )
}
