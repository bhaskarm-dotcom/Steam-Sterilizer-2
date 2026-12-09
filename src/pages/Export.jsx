import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Button from '../components/common/Button'
import { pages, company } from '../data/siteContent'
import { products } from '../data/products'

// Products named in the live Export paragraph
const exported = ['batch-steam-sterilizer-2', 'retort-steam-sterilizer', 'eto-sterilizer', 'continuous-steam-sterilizer-with-dryer', 'mbr-fumigation-machine', 'mass-ribben-paddle-blender', 'cone-mixuture', 's-s-liquid-mixing', 's-s-centrifugal-pump', 'vacuum-dryer', 'continuous-conveyor-dryer', 'tray-dryer']

export default function Export() {
  const e = pages.export
  return (
    <>
      <Seo title="Export" path="/export/" description="JB Brothers receives export enquiries from various parts of the world for sterilizers, fumigation machines, blenders, dryers and pumps." />
      <PageHeader title="Export" eyebrow="Global reach" crumbs={[{ label: 'Export' }]} />
      <section className="section-y"><Container className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <div className="prose-jb text-lg">{e.body.map((t) => <p key={t}>{t}</p>)}</div>
          <p className="mt-8 font-display font-semibold">{e.cta}</p>
          <p className="mt-2 flex items-center gap-2"><Mail size={18} aria-hidden="true" /><a className="link-u break-all" href={`mailto:${company.emailContact}`}>{company.emailContact}</a></p>
          <Button to="/contact/" className="mt-8">Export enquiry</Button>
        </div>
        <aside className="lg:col-span-5 bg-mist border-t-4 border-amber p-7" aria-labelledby="exp-list">
          <h2 id="exp-list" className="font-display font-bold text-lg mb-4">Machines named in our export range</h2>
          <ul className="border-t border-line">{exported.map((s) => { const p = products.find((x) => x.slug === s); return <li key={s}><Link className="link-row" to={`/${s}/`}>{p.name}</Link></li> })}</ul>
        </aside>
      </Container></section>
    </>
  )
}
