import { useMemo, useRef, useState } from 'react'
import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Picture from '../components/common/Picture'
import Pagination from '../components/common/Pagination'
import { clientLogos, clientList } from '../data/clients'

const PAGE_SIZE = 15

export default function Clients() {
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)
  const tableRef = useRef(null)
  const rows = useMemo(() => clientList.map((c, i) => ({ ...c, n: i + 1 })).filter((c) => `${c.name} ${c.city}`.toLowerCase().includes(q.trim().toLowerCase())), [q])
  const total = Math.max(1, Math.ceil(rows.length / PAGE_SIZE))
  const current = Math.min(page, total)
  const start = (current - 1) * PAGE_SIZE
  const visible = rows.slice(start, start + PAGE_SIZE)
  const goTo = (n) => { setPage(n); tableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  return (
    <>
      <Seo title="Our Clients" path="/our-clients/" description="Some of the valued clients of JB Brothers: spice and food companies and 105 textile mills across India, with their cities." />
      <PageHeader title="Our Clients" eyebrow="Trusted by" crumbs={[{ label: 'Our Clients' }]} />
      <section className="section-y bg-mist"><Container>
        <ul className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-5 gap-px bg-line border border-line">
          {clientLogos.map((c) => (<li key={c.image} className="bg-white grid place-items-center p-5 h-28"><span className="block w-full h-16 sm:h-20"><Picture name={c.image} alt={c.name} sizes="(min-width:768px) 18vw, 33vw" className="w-full h-full object-contain" /></span></li>))}
        </ul>
      </Container></section>
      <section aria-labelledby="list-h" className="section-y"><Container>
        <h2 id="list-h" className="h-section">List of some of our valued clients</h2><span className="rule-amber mt-5" aria-hidden="true" />
        <div className="mt-8 max-w-md">
          <label htmlFor="client-q" className="block text-sm font-semibold mb-1.5">Search clients or cities</label>
          <input id="client-q" type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} className="w-full min-h-12 px-4 border-2 border-line focus:border-amber focus:outline-none" />
          <p role="status" className="text-sm text-text-muted mt-2">{rows.length ? `Showing ${start + 1}–${start + visible.length} of ${rows.length}${rows.length !== clientList.length ? ` (filtered from ${clientList.length})` : ''} clients` : 'No clients match your search'}</p>
        </div>
        <div ref={tableRef} className="mt-6 overflow-x-auto border border-line scroll-mt-28">
          <table className="w-full text-left text-[0.95rem]">
            <caption className="sr-only">Valued clients of JB Brothers, with city</caption>
            <thead className="bg-ink text-white"><tr><th scope="col" className="px-4 py-3 w-16">No.</th><th scope="col" className="px-4 py-3">Client</th><th scope="col" className="px-4 py-3">City</th></tr></thead>
            <tbody className="divide-y divide-line">{visible.map((c) => (<tr key={c.n} className="even:bg-mist/60"><td className="px-4 py-2.5 tabular-nums text-text-muted">{c.n}</td><td className="px-4 py-2.5 font-semibold text-ink">{c.name}</td><td className="px-4 py-2.5">{c.city}</td></tr>))}</tbody>
          </table>
        </div>
        <Pagination page={current} total={total} onChange={goTo} label="Client list pages" />
      </Container></section>
    </>
  )
}
