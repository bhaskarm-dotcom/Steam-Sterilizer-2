import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { ChevronDown, X, Phone } from 'lucide-react'
import { mainNav } from '../../data/navigation'
import { company } from '../../data/siteContent'
import Button from '../common/Button'
import logo from '../../assets/logo/logo.png'

export default function MobileMenu({ open, onClose }) {
  const reduce = useReducedMotion()
  const panelRef = useRef(null)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const first = panelRef.current?.querySelector('a,button')
    first?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const f = panelRef.current?.querySelectorAll('a[href],button:not([disabled])')
        if (!f?.length) return
        const a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; document.removeEventListener('keydown', onKey) }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-black/60 lg:hidden" onClick={onClose} aria-hidden="true"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }} />
          <motion.div ref={panelRef} role="dialog" aria-modal="true" aria-label="Site menu"
            className="on-dark fixed right-0 top-0 bottom-0 z-[70] w-[min(22rem,92vw)] bg-ink text-white overflow-y-auto lg:hidden flex flex-col"
            initial={{ x: reduce ? 0 : '100%' }} animate={{ x: 0 }} exit={{ x: reduce ? 0 : '100%' }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-between px-5 h-[4.5rem] border-b border-white/10 shrink-0">
              <Link to="/" onClick={onClose} aria-label="JB Brothers – home"><img src={logo} alt="JB Brothers" width="140" height="29" className="h-7 w-auto" /></Link>
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid place-items-center size-11 hover:text-amber"><X size={24} /></button>
            </div>
            <nav aria-label="Mobile" className="px-5 py-4 flex-1">
              <ul>
                {mainNav.map((item) => (
                  <li key={item.label} className="border-b border-white/10">
                    {item.children ? (
                      <>
                        <div className="flex items-center">
                          <NavLink to={item.to} onClick={onClose} className="flex-1 py-3.5 font-display font-semibold">{item.label}</NavLink>
                          <button type="button" aria-expanded={expanded === item.label} aria-label={`${item.label} submenu`}
                            onClick={() => setExpanded(expanded === item.label ? null : item.label)} className="grid place-items-center size-11">
                            <ChevronDown size={20} className={`transition-transform ${expanded === item.label ? 'rotate-180' : ''}`} />
                          </button>
                        </div>
                        {expanded === item.label && (
                          <ul className="pb-3 pl-3 border-l-2 border-amber ml-1">
                            {item.children.map((c) => (
                              <li key={c.to}><Link to={c.to} onClick={onClose} className="block py-2 text-[0.95rem] text-[#d8d8d8] hover:text-amber">{c.label}</Link></li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <NavLink to={item.to} end={item.to === '/'} onClick={onClose} className="block py-3.5 font-display font-semibold">{item.label}</NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="p-5 border-t border-white/10 space-y-3 shrink-0">
              <Button to="/contact/" onClick={onClose} className="w-full">Request an Enquiry</Button>
              <a href={`tel:${company.mobiles[0].href}`} className="flex items-center justify-center gap-2 py-2 text-sm hover:text-amber"><Phone size={16} aria-hidden="true" /> {company.mobiles[0].label}</a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
