import { useState } from 'react'
import { motion } from 'motion/react'
import { products, productGroups } from '../../data/products'
import ProductCard from '../products/ProductCard'
import Reveal from '../common/Reveal'

/** Shows every product. Group filter is a plain button group (aria-pressed) and never hides products by default. */
export default function ProductGrid({ filterable = true, limit }) {
  const [group, setGroup] = useState('all')
  const list = products.map((p, i) => ({ p, i })).filter(({ p }) => group === 'all' || p.group === group).slice(0, limit)
  return (
    <div>
      {filterable && (
        <div role="group" aria-label="Filter products by type" className="flex flex-wrap gap-2 mb-8">
          {[{ id: 'all', label: `All (${products.length})` }, ...productGroups].map((g) => (
            <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}
              className={`relative isolate px-4 min-h-11 text-sm font-display font-semibold border-2 border-line bg-white transition-colors hover:border-amber ${group === g.id ? 'text-white !border-ink' : ''}`}>
              {group === g.id && <motion.span layoutId="chip-grid" className="absolute inset-0 -z-10 bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              {g.label}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-5 xs:grid-cols-2 md:grid-cols-3">
        {list.map(({ p, i }, n) => (
          <Reveal as="li" key={p.slug} delay={Math.min(n % 4, 3) * 0.07}><ProductCard product={p} index={i} /></Reveal>
        ))}
      </ul>
    </div>
  )
}
