import { useState } from 'react'
import Picture from './Picture'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { ZoomIn } from 'lucide-react'

export default function GalleryGrid({ items, limit }) {
  const [idx, setIdx] = useState(null)
  const list = items.slice(0, limit)
  return (
    <>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {list.map((it, i) => (
          <Reveal as="li" key={it.image} delay={(i % 3) * 0.06} y={16}>
            <button type="button" onClick={() => setIdx(i)} aria-label={`Enlarge photo: ${it.caption}`}
              className="group relative block w-full aspect-square bg-mist overflow-hidden border border-line">
              <Picture name={it.image} alt={it.alt} sizes="(min-width:768px) 33vw, 50vw" className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-ink/90 text-white text-sm font-semibold px-3 py-2 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300">
                <span className="text-left">{it.caption}</span><ZoomIn size={16} className="text-amber shrink-0" aria-hidden="true" />
              </span>
            </button>
          </Reveal>
        ))}
      </ul>
      <Lightbox items={list} index={idx} onClose={() => setIdx(null)} onIndex={setIdx} />
    </>
  )
}
