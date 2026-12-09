import { motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { products, productGroups } from '../../data/products'
import ProductCard from '../products/ProductCard'

/** Native scroll-snap carousel: swipe/trackpad/keyboard (cards are focusable links) plus prev/next buttons. */
export default function ProductSlider() {
  const [group, setGroup] = useState('all')
  const [pos, setPos] = useState({ start: true, end: false, pct: 0, ratio: 1, overflow: false })
  const track = useRef(null)
  const list = products.map((p, i) => ({ p, i })).filter(({ p }) => group === 'all' || p.group === group)

  const update = useCallback(() => {
    const t = track.current
    if (!t) return
    const max = t.scrollWidth - t.clientWidth
    setPos({ start: t.scrollLeft < 4, end: t.scrollLeft > max - 4, pct: max > 0 ? t.scrollLeft / max : 0, ratio: t.clientWidth / t.scrollWidth, overflow: max > 4 })
  }, [])
  useEffect(() => {
    const t = track.current
    t.scrollLeft = 0
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [group, update])

  const go = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.85, behavior: 'smooth' })
  const arrow = 'grid place-items-center size-12 border-2 border-ink bg-white text-ink hover:bg-amber hover:border-amber disabled:opacity-30 disabled:hover:bg-white disabled:hover:border-ink disabled:cursor-not-allowed transition-colors'

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Products">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div role="group" aria-label="Filter products by type" className="flex flex-wrap gap-2">
          {[{ id: 'all', label: `All (${products.length})` }, ...productGroups].map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}
              className={`relative isolate px-4 min-h-11 text-sm font-display font-semibold border-2 border-line bg-white transition-colors hover:border-amber ${group === g.id ? 'text-white !border-ink' : ''}`}>
              {group === g.id && <motion.span layoutId="chip-slider" className="absolute inset-0 -z-10 bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              {g.label}
            </button>
          ))}
        </div>
        <div className={`flex gap-2 ${pos.overflow ? '' : 'invisible'}`} aria-hidden={!pos.overflow}>
          <button type="button" className={arrow} onClick={() => go(-1)} disabled={pos.start} aria-label="Previous products"><ChevronLeft /></button>
          <button type="button" className={arrow} onClick={() => go(1)} disabled={pos.end} aria-label="Next products"><ChevronRight /></button>
        </div>
      </div>
      <ul ref={track} onScroll={update} tabIndex={-1}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pt-2 pb-6 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {list.map(({ p, i }, n) => (
          <motion.li key={`${group}-${p.slug}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 22, delay: Math.min(n, 6) * 0.05 }}
            className="snap-start shrink-0 basis-[80%] xs:basis-[46%] md:basis-[31.5%]"><ProductCard product={p} index={i} /></motion.li>
        ))}
      </ul>
      {pos.overflow && (
        <div className="relative h-1 bg-line mt-1 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-y-0 bg-amber" style={{ width: `${pos.ratio * 100}%`, left: `${pos.pct * (1 - pos.ratio) * 100}%` }} />
        </div>
      )}
    </div>
  )
}
