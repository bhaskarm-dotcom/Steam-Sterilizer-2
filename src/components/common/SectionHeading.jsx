import Reveal from './Reveal'
import SplitText from './SplitText'
import BlurText from './BlurText'

export default function SectionHeading({ eyebrow, title, intro, tone = 'light', align = 'left', as: H = 'h2', className = '' }) {
  const dark = tone === 'dark'
  return (
    <div className={`${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl ${className}`}>
      {eyebrow && <Reveal><p className={`eyebrow mb-3 ${dark ? 'text-amber' : 'text-ink-2'}`}>{eyebrow}</p></Reveal>}
      <H className={`h-section ${dark ? '!text-white' : ''}`}><SplitText text={title} /></H>
      <Reveal delay={0.25}><span className={`rule-amber mt-5 ${align === 'center' ? 'mx-auto' : ''}`} aria-hidden="true" /></Reveal>
      {intro && <BlurText text={intro} delay={0.3} className={`mt-5 text-lg ${dark ? 'text-[#d0d0d0]' : 'text-text-muted'}`} />}
    </div>
  )
}
