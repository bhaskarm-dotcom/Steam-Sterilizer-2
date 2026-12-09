import { motion, useReducedMotion } from 'motion/react'

/** Short fade/rise on route change (~220ms) — no exit delay so navigation never feels blocked. */
export default function PageTransition({ children }) {
  const reduce = useReducedMotion()
  if (reduce) return children
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}
