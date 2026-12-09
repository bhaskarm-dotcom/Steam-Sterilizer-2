import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'

function Word({ w, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{w}</motion.span>
}

/** Scroll-linked word reveal (React Bits "Scroll Reveal"): words brighten as the paragraph scrolls through view. */
export default function ScrollWords({ text, as: Tag = 'p', className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] })
  if (reduce) return <Tag className={className}>{text}</Tag>
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}><Word w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />{i < words.length - 1 && ' '}</span>
      ))}
    </Tag>
  )
}
