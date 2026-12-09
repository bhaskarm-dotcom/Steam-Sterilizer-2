import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

/** Scroll-reveal using transform + opacity only. Disabled under prefers-reduced-motion. */
export default function Reveal({ children, delay = 0, y = 24, as = 'div', className = '', once = true, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div
  if (reduce) return <Tag className={className} {...rest}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
