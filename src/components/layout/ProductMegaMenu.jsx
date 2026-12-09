import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { ChevronRight } from 'lucide-react'
import { productGroups, products } from '../../data/products'
import Picture from '../common/Picture'

const firstOf = (g) => products.find((p) => p.group === g).slug

/** Column 1: categories · column 2: that category's products · column 3: one link (image + title) for the hovered product. */
export default function ProductMegaMenu({ onNavigate, currentSlug }) {
  const reduce = useReducedMotion()
  const currentGroup = products.find((p) => p.slug === currentSlug)?.group
  const [cat, setCat] = useState(currentGroup || productGroups[0].id)
  const [active, setActive] = useState(currentSlug || firstOf(productGroups[0].id))
  const list = products.filter((p) => p.group === cat)
  const cur = products.find((p) => p.slug === active)
  const pick = (id) => { setCat(id); setActive(firstOf(id)) }

  return (
    <div className="grid lg:grid-cols-[15.5rem_1fr_21rem] min-h-[27rem]">
      {/* 1 — categories */}
      <ul className="bg-mist border-r border-line py-3" aria-label="Product categories">
        {productGroups.map((g) => (
          <li key={g.id}>
            <button type="button" onMouseEnter={() => pick(g.id)} onFocus={() => pick(g.id)} onClick={() => pick(g.id)} aria-pressed={cat === g.id}
              className={`w-full flex items-center justify-between gap-3 text-left px-5 py-3.5 border-l-4 font-display font-semibold text-[0.9rem] leading-snug transition-colors ${cat === g.id ? 'bg-white border-amber text-ink' : 'border-transparent text-ink-2 hover:bg-white/70'}`}>
              <span className="flex items-center gap-2">{g.label}{currentGroup === g.id && <span className="size-2 bg-amber shrink-0" title="Current category" />}</span><ChevronRight size={16} className={`shrink-0 transition-transform ${cat === g.id ? 'translate-x-0.5' : 'opacity-40'}`} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {/* 2 — products of the active category */}
      <div className="p-6">
        <p className="eyebrow text-ink mb-3 pb-3 border-b-2 border-amber/70">{productGroups.find((g) => g.id === cat).label}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={cat} initial={{ opacity: 0, x: reduce ? 0 : -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.15 }}>
            {list.map((p) => (
              <li key={p.slug}>
                <Link to={`/${p.slug}/`} onClick={onNavigate} aria-current={p.slug === currentSlug ? 'page' : undefined} onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 border-l-4 text-[0.92rem] leading-snug transition-all duration-200 hover:bg-mist hover:border-amber hover:pl-4 focus-visible:bg-mist focus-visible:border-amber ${active === p.slug ? 'bg-mist border-amber pl-4 font-semibold text-ink' : 'border-transparent text-ink-2'}`}>
                  <span className="flex items-center gap-2">{p.name}{p.slug === currentSlug && <span className="text-[0.65rem] font-display font-bold uppercase tracking-wider bg-amber text-ink px-1.5 py-0.5">Viewing</span>}</span>
                  <ChevronRight size={14} className={`shrink-0 transition-opacity ${active === p.slug ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>

      {/* 3 — a single link: image + title (+ summary) */}
      <div className="hidden lg:block bg-mist border-l border-line p-5">
        <Link to={`/${cur.slug}/`} onClick={onNavigate} tabIndex={-1} aria-hidden="true" className="group block h-full">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cur.slug} initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
              <div className="bg-white border border-line aspect-[4/3] overflow-hidden grid place-items-center">
                <Picture name={cur.images[0] || 'placeholder-logo'} alt="" sizes="21rem" className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${cur.images[0] ? 'object-contain p-2 mix-blend-multiply' : 'object-cover'}`} />
              </div>
              <p className="font-display font-bold text-ink mt-4 leading-snug group-hover:text-ink">{cur.name}</p>
              {cur.summary && <p className="text-sm text-text-muted mt-1.5 line-clamp-4">{cur.summary}</p>}
            </motion.div>
          </AnimatePresence>
        </Link>
      </div>
    </div>
  )
}
