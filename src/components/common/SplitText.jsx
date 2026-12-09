import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Split-text reveal (React Bits style): words or characters rise out of a mask, staggered.
 * Screen readers get the plain text; the animated copy is aria-hidden. Static under prefers-reduced-motion.
 */
export default function SplitText({ text, by = 'word', delay = 0, stagger, animateOnMount = false, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <span className={className}>{text}</span>
  const step = stagger ?? (by === 'char' ? 0.03 : 0.07)
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  const words = text.split(' ')
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial="hidden" {...trigger} variants={{ show: { transition: { staggerChildren: step, delayChildren: delay } } }} className="inline">
        {words.map((w, wi) => (
          <span key={wi}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] whitespace-nowrap">
              {(by === 'char' ? [...w] : [w]).map((c, ci) => (
                <motion.span key={ci} className="inline-block" variants={{ hidden: { y: '115%' }, show: { y: 0, transition: { duration: 0.75, ease: EASE } } }}>{c}</motion.span>
              ))}
            </span>
            {wi < words.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </span>
  )
}
