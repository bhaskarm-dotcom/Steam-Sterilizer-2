import Seo from '../components/common/Seo'
import PageHeader from '../components/common/PageHeader'
import Container from '../components/common/Container'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import Picture from '../components/common/Picture'
import ImageReveal from '../components/common/ImageReveal'
import { pages } from '../data/siteContent'

export default function About() {
  const a = pages.about
  const [, ...paras] = a.intro
  return (
    <>
      <Seo title="About Us" path="/about-us/" description="About JB Brothers: company background, profile and achievements, as published by the company." />
      <PageHeader title="About Us" crumbs={[{ label: 'About Us' }]} />
      <section className="section-y"><Container className="grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-7"><div className="prose-jb text-lg">{paras.map((t) => <p key={t}>{t}</p>)}</div></Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="bg-mist p-3 border border-line"><ImageReveal><Picture name="2018_01_batch-steam-sterilizer" alt="Batch steam sterilizer manufactured by JB Brothers" sizes="(min-width:1024px) 40vw, 100vw" className="w-full aspect-[5/4] object-cover" /></ImageReveal></div>
        </Reveal>
      </Container></section>
      <section aria-labelledby="profile" className="section-y bg-mist"><Container>
        <h2 id="profile" className="h-section">{a.profileTitle[0] + a.profileTitle.slice(1).toLowerCase()}</h2><span className="rule-amber mt-5" aria-hidden="true" />
        <dl className="mt-10 bg-white border border-line divide-y divide-line max-w-4xl">
          {a.profile.map(([k, v]) => (<div key={k} className="grid sm:grid-cols-[14rem_1fr] gap-x-6 px-5 py-4"><dt className="font-display font-bold text-ink">{k}</dt><dd className="text-text-muted">{v}</dd></div>))}
        </dl>
        <p className="mt-8 max-w-3xl text-text-muted">{a.closing}</p>
        <div className="mt-8 flex gap-3 flex-wrap"><Button to="/vision/" variant="dark">Vision</Button><Button to="/mission/" variant="outline-dark">Mission</Button><Button to="/quality/" variant="outline-dark">Quality</Button></div>
      </Container></section>
    </>
  )
}
