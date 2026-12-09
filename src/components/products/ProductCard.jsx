import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Picture from '../common/Picture'

export default function ProductCard({ product, index }) {
  const { slug, name, summary, images, comingSoon } = product
  return (
    <article className="product-card spotlight group h-full flex flex-col relative bg-white border border-line">
      <Link to={`/${slug}/`} className="block bg-mist aspect-[4/3] overflow-hidden relative" tabIndex={-1} aria-hidden="true">
        <Picture name={images[0] || 'placeholder-logo'} alt="" sizes="(min-width:1200px) 25vw, (min-width:768px) 33vw, (min-width:576px) 50vw, 100vw"
          className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${images[0] ? 'object-contain p-3 mix-blend-multiply' : 'object-cover'}`} />
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <p className="eyebrow text-text-muted mb-2">{String(index + 1).padStart(2, '0')}{comingSoon && ' · Coming soon'}</p>
        <h3 className="h-card"><Link to={`/${slug}/`} className="after:absolute after:inset-0 focus-visible:outline-offset-0">{name}</Link></h3>
        {summary && <p className="mt-2 text-[0.9375rem] text-text-muted line-clamp-3">{summary}</p>}
        <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-bold font-display uppercase tracking-wider text-ink">
          View Details <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}
