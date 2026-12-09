import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import useReducedMotion from '../../hooks/useReducedMotion'
import { Link } from 'react-router-dom'
import { ArrowRight, RotateCcw } from 'lucide-react'

/** Shown in place of the form after a successful submit: an amber ring + check that draw themselves, a receipt, next steps. */
export default function ThankYou({ sent, feedback, onReset }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
    ref.current?.focus({ preventScroll: true })
  }, [reduce])
  const draw = (delay) => (reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] } })
  const rows = [
    ['Name', sent.name],
    ['Email', sent.email],
    sent.product && ['Product', sent.product],
    ['Sent', sent.at.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })],
  ].filter(Boolean)

  return (
    <motion.div ref={ref} tabIndex={-1} role="status" aria-live="polite" className="on-dark relative overflow-hidden bg-ink text-white text-center px-6 py-12 sm:px-12 sm:py-16 outline-none"
      initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none" aria-hidden="true"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="relative">
        <svg viewBox="0 0 120 120" className="mx-auto size-28 sm:size-32" fill="none" aria-hidden="true">
          <motion.circle cx="60" cy="60" r="54" stroke="#edb820" strokeWidth="5" strokeLinecap="round" transform="rotate(-90 60 60)" {...draw(0)} />
          <motion.path d="M36 62 L53 78 L85 44" stroke="#edb820" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" {...draw(0.55)} />
        </svg>
        <p className="eyebrow text-amber mt-8">{feedback ? 'Feedback received' : 'Enquiry received'}</p>
        <h2 className="h-section !text-white mt-3">Thank you{sent.name ? `, ${sent.name.split(' ')[0]}` : ''}.</h2>
        <p className="mt-4 text-[#d8d8d8] max-w-md mx-auto text-lg">{feedback ? 'Your feedback has been sent to JB Brothers.' : 'Your enquiry has been sent to JB Brothers. We will reply to the email address you gave.'}</p>

        <dl className="mt-9 mx-auto max-w-md text-left border border-white/15 divide-y divide-white/10 bg-white/[0.04]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] gap-4 px-5 py-3 text-sm">
              <dt className="font-display font-bold uppercase tracking-wider text-xs text-amber pt-0.5">{k}</dt>
              <dd className="text-white break-words">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/products/" className="btn btn-primary">Browse products <ArrowRight size={16} aria-hidden="true" /></Link>
          <button type="button" onClick={onReset} className="btn btn-outline"><RotateCcw size={16} aria-hidden="true" /> {feedback ? 'Send more feedback' : 'Send another enquiry'}</button>
        </div>
      </div>
    </motion.div>
  )
}
