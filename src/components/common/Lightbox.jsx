import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import Picture from './Picture'

/** Accessible image lightbox: native <dialog> (focus trap + Esc), arrow-key navigation, animated open/close. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, items.length, onIndex])

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-label="Image viewer"
      className="on-dark m-0 p-0 w-screen h-dvh max-w-none max-h-none bg-transparent backdrop:bg-black/85 open:flex items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        {open && item && (
          <motion.figure key={index} className="relative max-w-[min(92vw,64rem)] w-full"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
            <div className="bg-white p-2 sm:p-4">
              <Picture name={item.image} alt={item.alt} sizes="(min-width:1024px) 60vw, 92vw" className="mx-auto max-h-[78dvh] w-auto object-contain" />
            </div>
            <figcaption className="text-white text-center mt-3 text-sm">{item.caption} <span className="text-[#bcbcbc]">({index + 1} / {items.length})</span></figcaption>
          </motion.figure>
        )}
      </AnimatePresence>
      <button type="button" onClick={onClose} aria-label="Close image viewer" className="absolute top-3 right-3 grid place-items-center size-12 bg-ink text-white hover:bg-amber hover:text-ink"><X /></button>
      {items.length > 1 && (<>
        <button type="button" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous image" className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 grid place-items-center size-12 bg-ink text-white hover:bg-amber hover:text-ink"><ChevronLeft /></button>
        <button type="button" onClick={() => onIndex((index + 1) % items.length)} aria-label="Next image" className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 grid place-items-center size-12 bg-ink text-white hover:bg-amber hover:text-ink"><ChevronRight /></button>
      </>)}
    </dialog>
  )
}
