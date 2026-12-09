import { motion, useScroll, useSpring } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

/** Scroll-linked reading progress along the header's lower edge (spring-smoothed). */
export default function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.5 })
  if (reduce) return null
  return <motion.div aria-hidden="true" className="absolute left-0 right-0 bottom-0 h-[3px] bg-amber origin-left" style={{ scaleX }} />
}
