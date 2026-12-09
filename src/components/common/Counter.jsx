import { useEffect, useRef, useState } from 'react'

/** Animated counter (GSAP ScrollTrigger). Renders the final value immediately for reduced-motion / no-JS paint. */
export default function Counter({ to, suffix = '', className = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(to)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let st, tween, cancelled = false
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const o = { n: 0 }
      setVal(0)
      tween = gsap.to(o, { n: to, duration: 1.6, ease: 'power2.out', paused: true, onUpdate: () => setVal(Math.round(o.n)) })
      st = ScrollTrigger.create({ trigger: ref.current, start: 'top 90%', once: true, onEnter: () => tween.play() })
    })
    return () => { cancelled = true; st?.kill(); tween?.kill() }
  }, [to])
  return <span ref={ref} className={className}>{val.toLocaleString('en-IN')}{suffix}</span>
}
