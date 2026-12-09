import { Link, NavLink, useLocation } from 'react-router-dom'
import { MapPin, Phone, Mail, Printer, ArrowUp, ArrowRight } from 'lucide-react'
import { company } from '../../data/siteContent'
import { footerNav } from '../../data/navigation'
import { products } from '../../data/products'
import Magnet from '../common/Magnet'
import logo from '../../assets/logo/logo.png'

const Heading = ({ children }) => (
  <h2 className="font-display font-bold text-xs uppercase tracking-[0.14em] text-white mb-5 pb-3 border-b border-white/10 flex items-center gap-3">
    <span className="size-2 bg-amber" aria-hidden="true" />{children}
  </h2>
)
const Row = ({ Icon, children }) => (
  <li className="flex gap-4">
    <span className="grid place-items-center size-10 shrink-0 bg-white/5 text-amber"><Icon size={18} aria-hidden="true" /></span>
    <span className="text-[0.95rem] leading-relaxed pt-1.5">{children}</span>
  </li>
)

export default function Footer() {
  const { pathname } = useLocation()
  const onProductPage = products.some((p) => `/${p.slug}/` === pathname || `/${p.slug}` === pathname)
  // Split links into two balanced lists: live footer menus first, then the other main pages
  const links = [...footerNav, { label: 'MD’s Desk', to: '/mds-desk/' }, { label: 'Industries', to: '/industries/' }, { label: 'Gallery', to: '/gallery/' }, { label: 'Products', to: '/products/' }]
  const half = Math.ceil(links.length / 2)
  return (
    <footer className="on-dark bg-ink text-[#d0d0d0]">
      <div className="container-x py-14 md:py-16 grid gap-12 md:grid-cols-12">
        {/* Brand + enquiry */}
        <div className="md:col-span-4">
          <Link to="/" aria-label="JB Brothers – home" className="inline-block"><img src={logo} alt="JB Brothers" width="937" height="192" className="h-12 w-auto" loading="lazy" /></Link>
          <p className="mt-6 font-display font-bold text-2xl leading-snug text-white max-w-sm">Looking for a machine? Send us your requirement.</p>
          <Magnet className="inline-block mt-7"><Link to="/contact/" className="btn btn-primary">Request an Enquiry <ArrowRight size={16} aria-hidden="true" /></Link></Magnet>
        </div>

        {/* Quick links, two columns */}
        <nav aria-label="Footer" className="md:col-span-4">
          <Heading>Quick links</Heading>
          <div className="grid grid-cols-2 gap-x-10">
            {[links.slice(0, half), links.slice(half)].map((col, i) => (
              <ul key={i} className="text-[0.92rem]">
                {col.map((l) => (<li key={l.to} className="border-b border-white/10 py-3"><NavLink to={l.to} className={({ isActive }) => `foot-link ${isActive || (l.to === '/products/' && onProductPage) ? 'is-active' : ''}`}>{l.label}</NavLink></li>))}
              </ul>
            ))}
          </div>
        </nav>

        {/* Contact */}
        <div className="md:col-span-4">
          <Heading>Contact us</Heading>
          <address className="not-italic">
            <ul className="space-y-4">
              <Row Icon={MapPin}>{company.address.join(' ')}</Row>
              <Row Icon={Phone}>
                <a href={`tel:${company.phoneHref}`} className="hover:text-amber">{company.phone}</a><br />
                {company.mobiles.map((m, i) => (<span key={m.href}>{i > 0 && ' / '}<a href={`tel:${m.href}`} className="hover:text-amber">{m.label}</a></span>))}
              </Row>
              <Row Icon={Printer}>Fax: {company.fax}</Row>
              <Row Icon={Mail}>
                <a href={`mailto:${company.emailFooter}`} className="hover:text-amber break-all">{company.emailFooter}</a><br />
                <a href={`mailto:${company.emailContact}`} className="hover:text-amber break-all">{company.emailContact}</a>
              </Row>
            </ul>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#1a1a1a]">
        <div className="container-x py-5 flex items-center justify-between gap-4 text-sm text-[#bcbcbc]">
          <p>© {new Date().getFullYear()} JB Brothers. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group inline-flex items-center gap-2 font-display font-semibold uppercase tracking-wider text-xs hover:text-amber">
            Back to top <span className="grid place-items-center size-9 bg-amber text-ink transition-transform group-hover:-translate-y-1"><ArrowUp size={16} aria-hidden="true" /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
