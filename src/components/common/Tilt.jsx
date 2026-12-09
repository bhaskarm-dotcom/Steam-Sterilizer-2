import { motion, useMotionValue, useSpring } from 'motion/react'
import useFinePointer from '../../hooks/useFinePointer'

/**
 * 3D tilt following the pointer (React Bits "Tilted Card"), spring-damped. Pointer devices only.
 * Same stable wrapper element whether or not the effect is enabled (see Magnet) so the hero image is never re-created.
 */
export default function Tilt({ children, max = 7, className = '' }) {
  const enabled = useFinePointer()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 15, mass: 0.4 })
  const sry = useSpring(ry, { stiffness: 150, damping: 15, mass: 0.4 })
  return (
    <motion.div className={className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={enabled ? (e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max) } : undefined}
      onPointerLeave={enabled ? () => { rx.set(0); ry.set(0) } : undefined}>
      {children}
    </motion.div>
  )
}
