import { ChevronLeft, ChevronRight } from 'lucide-react'

// 1 … 4 5 6 … 12 (all pages shown when there are 7 or fewer)
function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set([1, total, current - 1, current, current + 1])
  if (current <= 3) [2, 3, 4].forEach((n) => set.add(n))
  if (current >= total - 2) [total - 3, total - 2, total - 1].forEach((n) => set.add(n))
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b)
  return nums.flatMap((n, i) => (i > 0 && n - nums[i - 1] > 1 ? ['…', n] : [n]))
}

/** Accessible pagination: prev / numbered pages / next. Current page has aria-current="page". */
export default function Pagination({ page, total, onChange, label = 'Pagination' }) {
  if (total <= 1) return null
  const base = 'grid place-items-center min-w-11 h-11 px-3 border-2 font-display font-bold text-sm transition-colors'
  return (
    <nav aria-label={label} className="mt-8">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Previous page"
            className={`${base} border-line bg-white hover:border-ink disabled:opacity-35 disabled:hover:border-line`}><ChevronLeft size={18} aria-hidden="true" /></button>
        </li>
        {pageList(page, total).map((n, i) => (
          <li key={`${n}-${i}`}>
            {n === '…' ? <span className="grid place-items-center min-w-8 h-11 text-text-muted" aria-hidden="true">…</span> : (
              <button type="button" onClick={() => onChange(n)} aria-label={`Page ${n}`} aria-current={n === page ? 'page' : undefined}
                className={`${base} ${n === page ? 'bg-ink text-white border-ink' : 'border-line bg-white hover:border-amber'}`}>{n}</button>
            )}
          </li>
        ))}
        <li>
          <button type="button" onClick={() => onChange(page + 1)} disabled={page === total} aria-label="Next page"
            className={`${base} border-line bg-white hover:border-ink disabled:opacity-35 disabled:hover:border-line`}><ChevronRight size={18} aria-hidden="true" /></button>
        </li>
      </ul>
    </nav>
  )
}
