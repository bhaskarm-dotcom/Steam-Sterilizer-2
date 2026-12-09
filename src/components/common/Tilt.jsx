import { motion, useMotionValue, useSpring } from 'motion/react'
import useFinePointer from '../../hooks/useFinePointer'

/** 3D tilt following the pointer (React Bits "Tilted Card"), spring-damped. Pointer devices only. */
export default function Tilt({ children, max = 7, className = '' }) {
  const enabled = useFinePointer()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 15, mass: 0.4 })
  const sry = useSpring(ry, { stiffness: 150, damping: 15, mass: 0.4 })
  if (!enabled) return <div className={className}>{children}</div>
  return (
    <motion.div className={className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max) }}
      onPointerLeave={() => { rx.set(0); ry.set(0) }}>
      {children}
    </motion.div>
  )
}
