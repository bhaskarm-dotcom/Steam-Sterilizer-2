import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { Maximize2 } from 'lucide-react'
import Picture from '../common/Picture'
import Lightbox from '../common/Lightbox'

export default function ProductGallery({ name, images }) {
  const [i, setI] = useState(0)
  const [box, setBox] = useState(null)
  const reduce = useReducedMotion()
  const items = images.map((image, n) => ({ image, alt: `${name} – photo ${n + 1}`, caption: `${name} – photo ${n + 1}` }))
  if (!images.length) return null
  return (
    <div>
      <div className="relative bg-mist border border-line aspect-[4/3] overflow-hidden cursor-zoom-in" onClick={() => setBox(i)}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={images[i]} className="absolute inset-0" initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Picture priority={i === 0} name={images[i]} alt={items[i].alt} sizes="(min-width:1024px) 50vw, 100vw" className="w-full h-full object-contain p-3 mix-blend-multiply" />
          </motion.div>
        </AnimatePresence>
        <button type="button" aria-label="Enlarge photo" className="absolute right-2 top-2 grid place-items-center size-11 bg-ink text-white hover:bg-amber hover:text-ink"><Maximize2 size={18} /></button>
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2">
          {images.map((img, n) => (
            <li key={img}>
              <button type="button" onClick={() => setI(n)} aria-label={`Show photo ${n + 1}`} aria-current={n === i} className={`block w-full aspect-square bg-mist border-2 ${n === i ? 'border-amber' : 'border-line hover:border-steel'}`}>
                <Picture name={img} alt="" sizes="120px" className="w-full h-full object-contain p-1 mix-blend-multiply" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Lightbox items={items} index={box} onClose={() => setBox(null)} onIndex={setBox} />
    </div>
  )
}
