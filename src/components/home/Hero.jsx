import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Picture from '../common/Picture'
import useParallax from '../../hooks/useParallax'
import SplitText from '../common/SplitText'
import Magnet from '../common/Magnet'
import Tilt from '../common/Tilt'
import { company, featuredHome } from '../../data/siteContent'
import { getProduct } from '../../data/products'

export default function Hero() {
  const reduce = useReducedMotion()
  const imgRef = useRef(null)
  useParallax(imgRef, 36)
  const t = (d) => (reduce ? { duration: 0 } : { duration: 0.8, delay: d, ease: [0.16, 1, 0.3, 1] })
  return (
    <section aria-labelledby="hero-title" className="on-dark spotlight bg-ink text-white relative overflow-hidden" style={{ '--spot-size': '620px', '--spot': .10 }}>
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" aria-hidden="true"
        style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '56px 56px' }} />
      <div className="container-x relative grid md:grid-cols-12 gap-10 md:gap-8 items-center pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="md:col-span-6 lg:col-span-6">
          <motion.p className="eyebrow shiny" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={t(0)}>
            JB Brothers · Ahmedabad, India
          </motion.p>
          <h1 id="hero-title" className="h-display mt-5 !text-white">
            <SplitText text={company.heroHeading} animateOnMount delay={0.05} stagger={0.09} />
          </h1>
          <p className="mt-6 text-lg text-[#d8d8d8] max-w-xl">Steam sterilizers, ETO sterilizers, MBR fumigation machines, blenders, dryers and more, supplied to Indian and overseas markets as per international standards of performance, quality and reliability.</p>
          <motion.div className="mt-9 flex flex-wrap gap-3" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={t(0.65)}>
            <Magnet><Button to="/products/">Explore Products <ArrowRight size={16} aria-hidden="true" /></Button></Magnet>
            <Magnet><Button to="/contact/" variant="outline">Contact Us</Button></Magnet>
          </motion.div>
        </div>
        <div className="md:col-span-6 relative">
          <motion.div initial={reduce ? false : { opacity: 0, x: 40, scale: 0.98 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={t(0.25)}>
            <Tilt><div ref={imgRef} className="relative">
              <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 bg-amber" aria-hidden="true" />
              <div className="relative bg-[#ecebe8] p-2">
                <Picture priority name="2018_01_eto" alt="ETO sterilizer chambers with material loading trolleys, manufactured by JB Brothers"
                  sizes="(min-width:1024px) 50vw, 100vw" className="w-full aspect-[16/11] object-cover" />
              </div>
              <div className="hidden sm:block absolute -left-6 -bottom-8 w-2/5 bg-white p-2 shadow-2xl">
                <Picture name="2018_01_batch-steam-sterilizer-1" alt="Batch steam sterilizer with PLC control console" sizes="22vw" className="w-full aspect-[4/3] object-contain" />
              </div>
            </div></Tilt>
          </motion.div>
        </div>
      </div>
      <nav aria-label="Featured machines" className="relative border-t border-white/10 bg-[#1a1a1a]">
        <ul className="container-x grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {featuredHome.map((f) => {
            const p = getProduct(f.slug)
            return (
              <li key={f.slug} className="px-5 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                <Link to={`/${f.slug}/`} className="group relative flex items-center gap-4 py-5">
                  <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-amber origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 ease-out" aria-hidden="true" />
                  <span className="font-display font-extrabold text-3xl text-amber tabular-nums">{f.no}</span>
                  <span className="bg-[#ecebe8] size-14 shrink-0 p-1 overflow-hidden"><Picture name={p.images[0]} alt="" sizes="56px" className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" /></span>
                  <span className="font-display font-semibold text-sm leading-snug transition-colors group-hover:text-amber">{f.caption}</span>
                  <ArrowRight size={16} className="ml-auto shrink-0 text-amber transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </section>
  )
}
