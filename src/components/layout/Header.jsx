import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { ChevronDown, Menu, Phone, Mail } from 'lucide-react'
import { mainNav } from '../../data/navigation'
import { company } from '../../data/siteContent'
import useScrolled from '../../hooks/useScrolled'
import MobileMenu from './MobileMenu'
import ScrollProgress from './ScrollProgress'
import ProductMegaMenu from './ProductMegaMenu'
import { products } from '../../data/products'
import logo from '../../assets/logo/logo.png'

function Dropdown({ item, open, setOpen }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const isProducts = item.label === 'Products'
  const id = `submenu-${item.label.toLowerCase()}`
  const { pathname } = useLocation()
  const slug = pathname.replace(/^\/|\/$/g, '')
  const currentProduct = products.find((p) => p.slug === slug)
  const activeChild = !isProducts && item.children.find((c) => c.to.replace(/^\/|\/$/g, '') === slug)
  const sectionActive = isProducts ? Boolean(currentProduct || slug === 'products') : Boolean(activeChild)
  const timer = useRef(null)
  const enter = () => { clearTimeout(timer.current); setOpen(item.label) }
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen((cur) => (cur === item.label ? null : cur)), 220) }
  useEffect(() => () => clearTimeout(timer.current), [])
  return (
    <li ref={ref} className={`flex items-center ${isProducts ? 'static' : 'relative'}`}
      onMouseEnter={enter} onMouseLeave={leave}
      onBlur={(e) => { if (!ref.current.contains(e.relatedTarget)) setOpen(null) }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(null); ref.current.querySelector('button')?.focus() } }}>
      <div className={`nav-group relative flex items-center ${open ? 'is-open' : ''} ${sectionActive ? 'is-active' : ''}`}>
        <NavLink to={item.to} className={({ isActive }) => `nav-link pr-0 ${isActive || sectionActive ? 'active' : ''}`}>{item.label}</NavLink>
        <button type="button" aria-expanded={open} aria-controls={id} aria-label={`${item.label} submenu`}
          onClick={() => setOpen(open ? null : item.label)} className="nav-link !px-1.5">
          <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id={id} initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : 6 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
            className={`absolute top-full z-50 ${isProducts ? 'left-5 right-5 md:left-8 md:right-8 xl:left-10 xl:right-10' : 'left-0 w-60'}`}>
            <div className="bg-white text-ink border-t-4 border-amber shadow-2xl">
              {isProducts ? (
                <ProductMegaMenu onNavigate={() => setOpen(null)} currentSlug={currentProduct?.slug} />
              ) : (
                <ul className="py-2">
                  {item.children.map((c) => (
                    <li key={c.to}><Link to={c.to} onClick={() => setOpen(null)} aria-current={c.to === activeChild?.to ? 'page' : undefined} className={`block px-5 py-2.5 text-[0.9rem] border-l-4 transition-colors hover:bg-mist hover:border-amber ${c.to === activeChild?.to ? 'bg-mist border-amber font-semibold' : 'border-transparent'}`}>{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Header() {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openSub, setOpenSub] = useState(null)
  const { pathname } = useLocation()
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const [prevPath, setPrevPath] = useState(pathname)
  if (prevPath !== pathname) { setPrevPath(pathname); setOpenSub(null); setMenuOpen(false) } // close menus on navigation

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className="on-dark sticky top-0 z-50 bg-ink text-white">
        <div className={`hidden md:block bg-[#1a1a1a] text-[0.8125rem] overflow-hidden transition-[max-height,opacity] duration-300 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'}`}>
          <div className="container-x flex items-center justify-between h-10">
            <p className="text-[#bcbcbc]">Ahmedabad, Gujarat, India</p>
            <div className="flex items-center gap-6">
              <a href={`tel:${company.mobiles[0].href}`} className="flex items-center gap-2 hover:text-amber"><Phone size={14} aria-hidden="true" />{company.mobiles[0].label}</a>
              <a href={`mailto:${company.emailFooter}`} className="flex items-center gap-2 hover:text-amber"><Mail size={14} aria-hidden="true" />{company.emailFooter}</a>
            </div>
          </div>
        </div>
        <div className={`container-x relative flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-[4.5rem]'} ${scrolled ? 'shadow-lg' : ''}`}>
          <Link to="/" aria-label="JB Brothers – home" className="shrink-0">
            <img src={logo} alt="JB Brothers" width="937" height="192" className={`w-auto transition-[height] duration-300 ${scrolled ? 'h-8' : 'h-9'}`} />
          </Link>
          <nav aria-label="Main" className="hidden lg:block self-stretch">
            <ul className="flex items-stretch h-full">
              {mainNav.map((item) => item.children ? (
                <Dropdown key={item.label} item={item} open={openSub === item.label} setOpen={setOpenSub} />
              ) : (
                <li key={item.label} className="flex items-center"><NavLink to={item.to} end={item.to === '/'} className="nav-link">{item.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact/" className="btn btn-primary !min-h-10 !py-2 !px-4 hidden sm:inline-flex">Enquiry</Link>
            <button type="button" className="lg:hidden grid place-items-center size-11 hover:text-amber" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
