import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { SITE_URL } from '../../data/siteContent'

/** items: [{label, to}] — last item is the current page (no link). Emits BreadcrumbList JSON-LD. */
export default function Breadcrumb({ items, tone = 'dark' }) {
  const all = [{ label: 'Home', to: '/' }, ...items]
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, ...(it.to ? { item: `${SITE_URL}${it.to}` } : {}) })),
  }
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${tone === 'dark' ? 'text-[#d0d0d0]' : 'text-text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {all.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
            {it.to && i < all.length - 1 ? (
              <Link to={it.to} className="transition-colors hover:text-amber">{it.label}</Link>
            ) : (
              <span aria-current="page" className={tone === 'dark' ? 'text-white' : 'text-ink'}>{it.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\u003c') }} />
    </nav>
  )
}
