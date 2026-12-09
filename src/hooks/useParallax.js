import { useEffect } from 'react'

/** Subtle GSAP ScrollTrigger parallax (translateY only). Skipped for reduced-motion and small screens. GSAP loads lazily. */
export default function useParallax(ref, distance = 40) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const mq = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 768px)')
    if (!mq.matches) return
    let ctx
    let cancelled = false
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        gsap.to(el, { y: -distance, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    return () => { cancelled = true; ctx?.revert() }
  }, [ref, distance])
}
