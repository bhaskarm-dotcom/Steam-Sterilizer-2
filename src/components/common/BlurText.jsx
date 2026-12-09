import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

/** Blur-in text (React Bits style): each word fades from blur to sharp, staggered. */
export default function BlurText({ text, as: Tag = 'p', delay = 0, stagger = 0.025, animateOnMount = false, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <Tag className={className}>{text}</Tag>
  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial="hidden" {...trigger} variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}>
        {text.split(' ').map((w, i, a) => (
          <span key={i}>
            <motion.span className="inline-block" variants={{ hidden: { opacity: 0, filter: 'blur(8px)', y: 10 }, show: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.55, ease: 'easeOut' } } }}>{w}</motion.span>
            {i < a.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
