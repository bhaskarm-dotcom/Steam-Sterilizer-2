import { motion, useMotionValue, useSpring } from 'motion/react'
import useFinePointer from '../../hooks/useFinePointer'

/**
 * Magnetic hover (React Bits "Magnet"): the child drifts toward the cursor on a spring. Pointer devices only.
 * The wrapper element is always the same one (only the handlers are switched on), so enabling the effect after mount
 * never re-creates the children, which would reset the page's Largest Contentful Paint.
 */
export default function Magnet({ children, strength = 0.3, className = 'inline-block' }) {
  const enabled = useFinePointer()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 1 })
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 1 })
  return (
    <motion.div className={className} style={{ x: sx, y: sy }}
      onPointerMove={enabled ? (e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - (r.left + r.width / 2)) * strength); y.set((e.clientY - (r.top + r.height / 2)) * strength) } : undefined}
      onPointerLeave={enabled ? () => { x.set(0); y.set(0) } : undefined}>
      {children}
    </motion.div>
  )
}
