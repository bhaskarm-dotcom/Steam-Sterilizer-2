import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

/** Image reveal: a clip-path wipe with a slow settle zoom on the contents. */
export default function ImageReveal({ children, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div className={`overflow-hidden ${className}`} initial={{ clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div initial={{ scale: 1.18 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>
    </motion.div>
  )
}
