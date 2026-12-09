import { useSearchParams } from 'react-router-dom'
import { MapPin, Phone, Mail, Printer } from 'lucide-react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import EnquiryForm from '../components/common/EnquiryForm'
import { company } from '../data/siteContent'
import { products } from '../data/products'

const Row = ({ Icon, title, children }) => (
    <div className="flex gap-4 p-5 bg-white border border-line"><Icon className="text-ink shrink-0 mt-1" aria-hidden="true" /><div><h2 className="font-display font-bold text-ink">{title}</h2><div className="text-text-muted mt-1">{children}</div></div></div>)

export default function Contact() {
  const [params] = useSearchParams()
  const wanted = params.get('product')
  const product = products.find((p) => p.name === wanted)?.name || ''
  return (
    <>
      <Seo title="Contact Us" path="/contact/" description="Contact JB Brothers, 432-B, Opp. Sharda Estate, Nr. Anil Starch, Anil Road, Ahmedabad – 380 025, Gujarat, India." />
      <PageHeader title="Contact Us" eyebrow="Enquiry" crumbs={[{ label: 'Contact Us' }]} />
      <section className="section-y"><Container className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4">
          <Row Icon={MapPin} title="Our Location">{company.address.map((l) => <span key={l} className="block">{l}</span>)}</Row>
          <Row Icon={Phone} title="Contact us Anytime">
            <span className="block">Phone: <a className="link-u" href={`tel:${company.phoneHref}`}>{company.phone}</a></span>
            <span className="block">Mobile: {company.mobiles.map((m, i) => <span key={m.href}>{i > 0 && ' / '}<a className="link-u" href={`tel:${m.href}`}>{m.label}</a></span>)}</span>
          </Row>
          <Row Icon={Printer} title="Fax">{company.fax}</Row>
          <Row Icon={Mail} title="Write Some Words"><a className="link-u break-all" href={`mailto:${company.emailContact}`}>{company.emailContact}</a><br /><a className="link-u break-all" href={`mailto:${company.emailFooter}`}>{company.emailFooter}</a></Row>
        </div>
        <div className="lg:col-span-7 border border-line border-t-4 border-t-amber p-6 sm:p-9">
          <EnquiryForm defaultProduct={product} header={<><h2 className="h-section">Send an enquiry</h2><p className="mt-3 mb-7 text-text-muted">Fields marked * are required.</p></>} />
        </div>
      </Container></section>
    </>
  )
}
