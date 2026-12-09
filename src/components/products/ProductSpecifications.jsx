export default function ProductSpecifications({ specs, ordered }) {
  const rowCls = 'grid sm:grid-cols-[minmax(9rem,14rem)_1fr] gap-x-6 px-4 py-3 odd:bg-white even:bg-mist/60'
  if (ordered) {
    return (
      <ul className="border border-line divide-y divide-line">
        {ordered.map((r, i) => {
          if (r.type === 'head') return <li key={i} className="bg-ink text-white px-4 py-2.5 font-display font-bold text-sm tracking-wide">{r.text}</li>
          if (r.type === 'spec') return (
            <li key={i}><dl className={rowCls}><dt className="font-semibold text-ink">{r.key}</dt><dd className="text-text-muted">{r.value}</dd></dl></li>
          )
          return <li key={i} className="px-4 py-3 text-text-muted odd:bg-white even:bg-mist/60">{r.text}</li>
        })}
      </ul>
    )
  }
  return (
    <ul className="border border-line divide-y divide-line">
      {specs.map((r, i) => (
        <li key={i}><dl className={rowCls}><dt className="font-semibold text-ink">{r.key}</dt><dd className="text-text-muted">{r.value}</dd></dl></li>
      ))}
    </ul>
  )
}
