import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon, { WhatsappIcon } from '../components/Icons.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import Reveal from '../components/Reveal.jsx'
import TwoLine from '../components/TwoLine.jsx'
import { contact, metrics, sectors, services, stages, steps } from '../data/site.js'

const heroImages = [
  '/images/hero-refinery.jpg',
  '/images/about-platform.jpg',
  '/images/cta-platform.jpg',
]

const serviceHref = (service) =>
  service.slug === 'equipment-rental' ? '/equipment' : `/services#${service.slug}`

function FeatureService({ service, index }) {
  return (
    <article className="feature-service h-full">
      <img src={service.image} alt="" loading="lazy" />
      <div className="feature-shade" aria-hidden="true" />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
        <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-gold-2">
          {String(index + 1).padStart(2, '0')} / Service
        </p>
        <h3 className="mt-3 max-w-[18ch] text-[clamp(1.45rem,2.4vw,2rem)]">{service.title}</h3>
        <p className="mt-2 max-w-[42ch] text-[0.88rem] leading-relaxed text-white/75">
          {service.blurb}
        </p>
        <Link
          to={serviceHref(service)}
          className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.1em] text-white"
        >
          View service
          <Icon name="arrow-up-right" size={15} className="text-gold-2" />
        </Link>
      </div>
    </article>
  )
}

function ServiceTile({ service, index }) {
  return (
    <article className="service-tile h-full">
      <div className="aspect-[16/10] overflow-hidden bg-cream">
        <img src={service.image} alt="" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold-ink">
          {String(index + 1).padStart(2, '0')} / Service
        </p>
        <h3 className="mt-2 text-lg">{service.title}</h3>
        <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{service.blurb}</p>
        <Link
          to={serviceHref(service)}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-ink"
        >
          View service
          <Icon name="arrow-right" size={14} className="text-gold-ink" />
        </Link>
      </div>
    </article>
  )
}

function EquipmentBand({ service }) {
  return (
    <article className="equipment-band h-full">
      <div className="relative min-h-[240px] overflow-hidden md:min-h-full">
        <img src={service.image} alt="" loading="lazy" />
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-9">
        <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-gold-2">
          06 / Service
        </p>
        <h3 className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)]">{service.title}</h3>
        <p className="mt-3 max-w-[48ch] text-[0.9rem] leading-relaxed text-white/70">
          {service.blurb}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/equipment" className="btn btn-gold btn-sm">
            View equipment
            <Icon name="arrow-up-right" />
          </Link>
          <Link to="/contact" className="btn btn-ghost btn-sm">
            Ask for a quote
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(0)
  const [heroIndex, setHeroIndex] = useState(0)
  const stage = stages[activeStage]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [])

  const onTabKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next =
      event.key === 'ArrowRight'
        ? (activeStage + 1) % stages.length
        : (activeStage - 1 + stages.length) % stages.length
    setActiveStage(next)
    document.getElementById(`stage-tab-${next}`)?.focus()
  }

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          {heroImages.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={`hero-slide ${index === heroIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>
        <div className="hero-scrim" aria-hidden="true" />

        <div className="shell relative z-10 flex flex-1 items-center">
          <div className="grid w-full items-center gap-12 pb-12 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow-light">Oil &amp; gas engineering</p>
              <h1>
                <TwoLine first="Engineering for" second="oil and gas sites." />
              </h1>
              <p className="hero-lede">
                Rossini works in petroleum and gas, industrial construction, mechanical services,
                material engineering and equipment rental. We can take one part of a job or the
                whole scope.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link to="/services" className="btn btn-gold">
                  What we do
                  <Icon name="arrow-up-right" />
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Contact us
                  <Icon name="arrow-right" />
                </Link>
              </div>

              <a
                href={contact.phoneHref}
                className="mt-6 inline-flex items-center gap-3 text-[0.8rem] text-white/60 transition hover:text-white"
              >
                <Icon name="phone" size={17} className="flex-none text-gold-2" />
                Call us
                <span className="font-extrabold text-white">{contact.phone}</span>
              </a>
            </div>

            <div className="w-full max-w-[440px] lg:justify-self-end">
              <QuoteForm compact />
            </div>
          </div>
        </div>

        <div className="stat-bar">
          <div className="shell grid grid-cols-2 sm:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="stat-item border-l border-white/15 first:border-l-0"
              >
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Sectors ---------------- */}
      <div className="border-b border-line bg-white" aria-label="Sectors we support">
        <div className="shell flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
          <p className="flex-none text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-gold-ink">
            Sectors we support
          </p>
          <div className="flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <span key={sector} className="sector-chip">
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- Who we are ---------------- */}
      <section className="section bg-cream">
        <div className="shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <div className="grid grid-cols-4 gap-3">
              <div className="col-span-4 aspect-[4/3] overflow-hidden rounded">
                <img
                  src="/images/about-platform.jpg"
                  alt="Offshore platform and support vessel"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 aspect-[16/10] overflow-hidden rounded">
                <img
                  src="/images/safety-hardhat.jpg"
                  alt="Hard hat and safety glasses ready on site"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-col justify-center rounded bg-ink p-5 text-white">
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-gold-2">
                  One team
                </p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-white/75">
                  Services and equipment from one company.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <p className="eyebrow">Who we are</p>
            <h2 className="max-w-[28ch] text-[clamp(2.1rem,4vw,3.5rem)]">
              <TwoLine first="One company for" second="the whole job." />
            </h2>
            <p className="mt-6 max-w-[54ch] leading-relaxed text-muted">
              Rossini Oil &amp; Gas works in petroleum and gas, industrial construction, mechanical
              services, material engineering and equipment rental. We can be asked for one of these
              or for the whole scope.
            </p>

            <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {['Six service lines', 'Equipment for site work', 'Available 24/7'].map((item) => (
                <p key={item} className="text-[0.88rem] font-bold text-ink">
                  {item}
                </p>
              ))}
            </div>

            <Link to="/about" className="btn btn-outline mt-8">
              About us
              <Icon name="arrow-up-right" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------------- What we do ---------------- */}
      <section className="section bg-white">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <Reveal>
              <p className="eyebrow">What we do</p>
              <h2 className="max-w-[30ch] text-[clamp(2.25rem,4.6vw,4rem)]">
                <TwoLine first="Six services." second="One point of contact." />
              </h2>
            </Reveal>
            <Reveal delay={80} className="max-w-sm lg:justify-self-end">
              <p className="text-sm leading-relaxed text-muted">
                We can take a single service, coordinate the whole scope, or supply the equipment
                that goes with it.
              </p>
              <Link
                to="/services"
                className="mt-4 inline-flex items-center gap-2 text-[0.75rem] font-extrabold uppercase tracking-[0.1em] text-ink"
              >
                See all services
                <Icon name="arrow-right" size={15} className="text-gold-ink" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
            <Reveal delay={40} className="h-full md:col-span-1 lg:col-span-7">
              <FeatureService service={services[0]} index={0} />
            </Reveal>
            <Reveal delay={80} className="h-full md:col-span-1 lg:col-span-5">
              <FeatureService service={services[1]} index={1} />
            </Reveal>
            {services.slice(2, 5).map((service, index) => (
              <Reveal
                key={service.slug}
                delay={120 + index * 40}
                className="h-full lg:col-span-4"
              >
                <ServiceTile service={service} index={index + 2} />
              </Reveal>
            ))}
            <Reveal delay={260} className="h-full lg:col-span-12">
              <EquipmentBand service={services[5]} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- Equipment rental ---------------- */}
      <section id="equipment" className="section bg-ink text-white">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <Reveal>
              <p className="eyebrow eyebrow-light">Equipment rental</p>
              <h2 className="max-w-[30ch] text-[clamp(2.25rem,4.6vw,4rem)]">
                <TwoLine first="Equipment for" second="site work." />
              </h2>
            </Reveal>
            <Reveal delay={80} className="max-w-sm lg:justify-self-end">
              <p className="text-sm leading-relaxed text-white/65">
                We are adding the fleet in stages. It starts with equipment used on most sites.
              </p>
              <Link to="/equipment" className="btn btn-ghost btn-sm mt-4">
                Fleet details
                <Icon name="arrow-up-right" />
              </Link>
            </Reveal>
          </div>

          <div
            className="mt-11 grid gap-3 sm:grid-cols-4"
            role="tablist"
            aria-label="Rental fleet stages"
          >
            {stages.map((item, index) => (
              <button
                key={item.id}
                id={`stage-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeStage === index}
                aria-controls={`stage-panel-${index}`}
                tabIndex={activeStage === index ? 0 : -1}
                className="stage-tab"
                data-active={activeStage === index}
                onClick={() => setActiveStage(index)}
                onKeyDown={onTabKeyDown}
              >
                <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-white/40">
                  {item.num}
                </span>
                <span className="mt-1 block text-sm font-extrabold">{item.tab}</span>
                <span className="mt-1 block text-[0.78rem] leading-snug text-white/55">
                  {item.title}
                </span>
              </button>
            ))}
          </div>

          <div
            id={`stage-panel-${activeStage}`}
            role="tabpanel"
            aria-labelledby={`stage-tab-${activeStage}`}
            className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="rounded border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-gold-2">
                Stage {stage.num}
              </p>
              <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)]">{stage.title}</h3>
              <p className="mt-4 max-w-[58ch] leading-relaxed text-white/70">{stage.summary}</p>

              <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {stage.chips.map((chip) => (
                  <div
                    key={chip}
                    className="flex items-center gap-2.5 rounded border border-white/10 bg-ink-2 px-3.5 py-3 text-[0.82rem] font-semibold text-white/85"
                  >
                    <Icon name="check" size={14} className="flex-none text-gold-2" />
                    {chip}
                  </div>
                ))}
              </div>
            </div>

            <aside className="stage-visual relative min-h-[300px] overflow-hidden rounded">
              <img src="/images/service-equipment.jpg" alt="" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-gold-2">
                  Stage note
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/80">{stage.note}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn btn-gold btn-sm">
                    Ask for equipment
                    <Icon name="arrow-up-right" />
                  </Link>
                  <Link to="/equipment" className="btn btn-ghost btn-sm">
                    Fleet details
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------------- How we work ---------------- */}
      <section className="section bg-cream-2">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="self-start">
            <p className="eyebrow">About Rossini</p>
            <h2 className="max-w-[26ch] text-[clamp(2rem,3.8vw,3.3rem)]">
              <TwoLine first="One team," second="clear handovers." />
            </h2>
            <p className="mt-6 max-w-[48ch] leading-relaxed text-muted">
              We keep services and equipment under one roof. It means fewer handovers and one point
              of contact when a scope changes.
            </p>

            <div className="mt-8 border-l-2 border-gold pl-5">
              <p className="text-[0.92rem] leading-relaxed text-muted">
                For work or equipment, call {contact.phone}. We are available 24/7.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {steps.map((step, index) => (
              <Reveal
                key={step.num}
                delay={index * 60}
                className="border-t-2 border-ink bg-white p-6"
              >
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-gold-ink">
                  {step.num}
                </p>
                <h3 className="mt-3 text-lg">{step.title}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Closing CTA ---------------- */}
      <section className="relative overflow-hidden py-24 text-white lg:py-28">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/images/cta-platform.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="shell relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <p className="eyebrow eyebrow-light">Contact</p>
            <h2 className="max-w-[20ch] text-[clamp(2.2rem,4.4vw,4rem)]">
              <TwoLine first="Need something" second="done?" />
            </h2>
            <p className="mt-5 max-w-[50ch] leading-relaxed text-white/70">
              Send us the scope and dates. We will tell you what we can supply and what it will cost.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/contact" className="btn btn-gold">
                Contact us
                <Icon name="arrow-up-right" />
              </Link>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <WhatsappIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <QuoteForm compact title="Send the details" id="cta-quote" />
            <p className="mt-3 text-center text-[0.72rem] text-white/55">
              Or call {contact.phone}. Office hours: {contact.hours}.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
