import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import { metrics, values } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageMeta
        title="About Rossini Oil & Gas | Integrated engineering"
        description="Rossini Oil & Gas is an integrated engineering company serving the oil and gas industry with petroleum, construction, mechanical, materials and equipment rental capability."
      />

      <PageHero
        image="./images/about-platform.jpg"
        current="About"
        eyebrow="Who we are"
        title="Built for serious site work."
        lede="We work across petroleum and gas, construction, mechanical services, material engineering and equipment rental."
      />

      <section className="section bg-white">
        <div className="shell grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="max-w-[11ch] text-[clamp(2.2rem,4.5vw,4rem)]">One team. <span className="text-gold-ink">Real work.</span></h2>
            <div className="relative mt-8">
              <div className="overflow-hidden rounded-[1.75rem] shadow-[var(--shadow-card)]">
                <img src="./images/hero-refinery.jpg" alt="Refinery and process plant" loading="lazy" className="aspect-[4/4.5] w-full object-cover transition duration-700 hover:scale-[1.02]" />
              </div>
              <div className="absolute -bottom-5 -right-3 rounded-[1.25rem] border border-line bg-white p-5 shadow-[var(--shadow-soft)] sm:-right-6 sm:p-6">
                <p className="font-display text-[2rem] font-bold leading-none tracking-[-0.04em] text-ink">24/7</p>
                <p className="mt-2 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-muted">Availability</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:pt-10">
            <p className="text-[1.1rem] leading-[1.95] text-body">
              Rossini Oil and Gas is an integrated engineering company. Our work covers petroleum
              and gas, industrial construction, mechanical service, material engineering and
              equipment rental.
            </p>
            <p className="mt-5 text-[1.02rem] leading-[1.95] text-muted">
              Keeping these services under one company means fewer handovers between contractors.
              We can take a defined scope, or coordinate the wider job.
            </p>
            <p className="mt-5 text-[1.02rem] leading-[1.95] text-muted">
              We are practical about site work: clear scopes, proper mobilisation, and people you can
              actually reach when plans change.
            </p>

            <div className="mt-8 rounded-[1.25rem] border border-gold/25 bg-cream-2 p-6">
              <p className="text-[0.74rem] font-bold uppercase tracking-[0.16em] text-gold-ink">Our name</p>
              <p className="mt-3 text-[1rem] leading-[1.9] text-body">
                The name Rossini comes from Italian composer Gioachino Rossini. For us, it is a
                reminder to take pride in the craft.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn btn-dark">See our services <Icon name="arrow-up-right" /></Link>
              <Link to="/contact" className="btn btn-outline">Talk to us</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section grid-lines bg-cream">
        <div className="shell">
          <Reveal className="max-w-[46rem]">
            <p className="eyebrow">What guides us</p>
            <h2 className="text-[clamp(2.2rem,4.6vw,4.2rem)]">How we <span className="text-gold-ink">work.</span></h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70} className="group rounded-[1.5rem] border border-line bg-white p-7 shadow-[0_16px_40px_-34px_rgba(8,19,33,0.35)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
                <span className="icon-chip"><Icon name={value.icon} size={20} /></span>
                <p className="mt-6 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-ink">0{index + 1}</p>
                <h3 className="mt-2 text-[1.45rem]">{value.title}</h3>
                <p className="mt-3 text-[0.96rem] leading-[1.85] text-muted">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white overflow-hidden">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[1.75rem]">
              <img src="./images/safety-hardhat.jpg" alt="Hard hat and safety glasses ready on site" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.02]" />
            </div>
            <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-ink/55 px-4 py-2 text-[0.74rem] font-semibold tracking-[0.08em] text-white backdrop-blur-md">Safety comes first</div>
          </Reveal>
          <Reveal delay={90}>
            <p className="eyebrow">How we operate</p>
            <h2 className="max-w-[12ch] text-[clamp(2rem,4vw,3.6rem)]">Safe work. <span className="text-gold-ink">Clear plan.</span></h2>
            <p className="mt-6 max-w-[36rem] text-[1.02rem] leading-[1.95] text-muted">
              Safety affects the sequence of work, the equipment we select and the people we put on
              the job. If a task cannot be done safely, the plan changes.
            </p>
            <ul className="mt-8 grid gap-4">
              {[
                'Documented scopes before work starts',
                'Equipment checked before it reaches site',
                'Direct contact with the people doing the work',
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-4 rounded-[1rem] border border-line bg-cream-2 px-5 py-4">
                  <span className="mt-0.5 grid h-7 w-7 flex-none place-items-center rounded-full bg-gold/15 text-gold-ink">
                    <Icon name="check" size={14} strokeWidth={2.4} />
                  </span>
                  <span className="text-[0.96rem] leading-[1.7] text-body">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="shell">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, index) => (
              <Reveal key={metric.label} delay={index * 60} className="border-t border-white/15 pt-5">
                <strong className="block font-display text-[clamp(2.4rem,4vw,3.8rem)] font-bold leading-none tracking-[-0.05em] text-gold-2">{metric.value}</strong>
                <span className="mt-3 block text-[0.9rem] text-white/62">{metric.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Any questions?<br /><span className="text-gold-2">Ask us.</span></>}
        text="Call us or send a short note. We will answer what we can."
      />
    </>
  )
}
