import Container from './Container'
import Breadcrumb from './Breadcrumb'

/** Charcoal page-title band (mirrors the live site's #222 page-title bar). */
export default function PageHeader({ title, eyebrow, crumbs, children }) {
  return (
    <header className="on-dark bg-ink pt-12 pb-12 md:pt-16 md:pb-16 border-b-4 border-amber">
      <Container>
        <Breadcrumb items={crumbs} />
        {eyebrow && <p className="eyebrow text-amber mt-8">{eyebrow}</p>}
        <h1 className="h-display !text-white mt-3 max-w-4xl" style={{ fontSize: 'clamp(1.875rem, 1.2rem + 2.8vw, 3.25rem)' }}>{title}</h1>
        {children && <div className="mt-5 text-[#d0d0d0] max-w-2xl text-lg">{children}</div>}
      </Container>
    </header>
  )
}
