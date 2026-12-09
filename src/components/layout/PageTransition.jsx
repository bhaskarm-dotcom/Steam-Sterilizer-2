import { useEffect } from 'react'
import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

// The very first page load is never animated: the pre-rendered HTML must be fully visible so it paints before JavaScript
// hydrates it. Only later client-side route changes get the short fade/rise. (On the server the flag never flips.)
let firstLoad = true

export default function PageTransition({ children }) {
  const reduce = useReducedMotion()
  const skip = firstLoad
  useEffect(() => { firstLoad = false }, [])
  if (reduce || skip) return children
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}
