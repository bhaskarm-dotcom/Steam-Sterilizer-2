import { Link, useParams } from 'react-router-dom'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import Picture from '../components/common/Picture'
import NotFound from './NotFound'
import { industries, industryNotes } from '../data/industries'
import { industryDescription } from '../data/seoMeta'

export default function IndustryDetail() {
  const { slug } = useParams()
  const ind = industries.find((i) => i.slug === slug)
  if (!ind) return <NotFound />
  const notes = industryNotes[ind.slug]
  return (
    <>
      <Seo title={ind.name} path={`/industries/${ind.slug}/`} description={industryDescription(ind)} />
      <PageHeader title={ind.name} eyebrow="Industries" crumbs={[{ label: 'Industries', to: '/industries/' }, { label: ind.name }]} />
      <section className="section-y"><Container className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {notes ? (
            <>
              <h2 className="h-section">From our published content</h2><span className="rule-amber mt-5" aria-hidden="true" />
              <ul className="mt-8 space-y-4 prose-jb">{notes.map((n) => <li key={n} className="border-l-4 border-amber pl-4">{n}</li>)}</ul>
            </>
          ) : (
            <>
              <h2 className="h-section">Details coming soon</h2><span className="rule-amber mt-5" aria-hidden="true" />
              <p className="mt-6 prose-jb text-text-muted">A detailed description of our {ind.name.toLowerCase()} work has not been published yet. Please contact us to discuss your requirement.</p>
            </>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/products/" variant="dark">Browse products</Button>
            <Button to={`/contact/?product=`} variant="outline-dark">Contact Us</Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          {ind.photo ? <Picture name={ind.photo} alt="Stainless steel food processing machinery blades" sizes="(min-width:1024px) 40vw, 100vw" className="w-full aspect-[4/3] object-cover" />
            : <div className="bg-ink aspect-[4/3] grid place-items-center">{ind.icon && <Picture name={ind.icon} alt="" className="size-20" />}</div>}
        </div>
      </Container></section>
      <section className="bg-mist py-10"><Container><p className="text-text-muted">Other industries: {industries.filter((i) => i.slug !== ind.slug).map((i, n) => <span key={i.slug}>{n > 0 && ', '}<Link className="link-btn !ml-1 !my-1" to={`/industries/${i.slug}/`}>{i.name}</Link></span>)}</p></Container></section>
    </>
  )
}
