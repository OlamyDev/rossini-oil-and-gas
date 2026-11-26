import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import TwoLine from '../components/TwoLine.jsx'
import { metrics, values } from '../data/site.js'

export default function About() {
  return (
    <>
      <PageMeta
        title="About Rossini Oil & Gas — Integrated engineering"
        description="Rossini Oil & Gas is an integrated engineering company serving the oil and gas industry with petroleum, construction, mechanical, materials and equipment rental capability."
      />

      <PageHero
        image="/images/about-platform.jpg"
        current="About"
        eyebrow="Who we are"
        title="About Rossini Oil & Gas."
        lede="Rossini works in petroleum and gas, construction, mechanical services, material engineering and equipment rental."
      />

      <section className="section bg-white">
        <div className="shell grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="max-w-[24ch] text-[clamp(1.9rem,3.4vw,2.9rem)]">
              <TwoLine first="An integrated" second="engineering company." />
            </h2>
            <div className="mt-7 overflow-hidden rounded">
              <img
                src="/images/hero-refinery.jpg"
                alt="Refinery and process plant"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={90} className="prose max-w-none">
            <p className="text-[1.02rem]">
              Rossini Oil &amp; Gas is an integrated engineering company. Our work covers petroleum
              and gas, industrial construction, mechanical service, material engineering and
              equipment rental.
            </p>
            <p>
              Keeping these services under one company means fewer handovers between contractors.
              We can take a defined scope or coordinate the whole job.
            </p>
            <p>
              We work on site: clear scopes, coordinated mobilisation and people who can be reached
              when plans change.
            </p>

            <div className="mt-8 border-l-2 border-gold bg-cream-2 p-6">
              <p className="text-[0.95rem] leading-relaxed text-ink">
                ROSSINI draws its name from the renowned Italian composer Gioachino Rossini, whose
                operas continue to inspire creativity and excellence in our work.
              </p>
              <p className="mt-3 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                About our name
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services" className="btn btn-dark">
                What we do
                <Icon name="arrow-up-right" />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal className="max-w-[42rem]">
            <p className="eyebrow">What guides us</p>
            <h2 className="text-[clamp(2rem,3.6vw,3.2rem)]">
              <TwoLine first="How we" second="work." />
            </h2>
          </Reveal>

          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal
                key={value.title}
                delay={index * 60}
                className="h-full rounded border border-line bg-white p-6 transition hover:border-gold"
              >
                <span className="icon-chip">
                  <Icon name={value.icon} size={22} />
                </span>
                <h3 className="mt-5 text-[1.05rem]">{value.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-muted">{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="overflow-hidden rounded">
            <img
              src="/images/safety-hardhat.jpg"
              alt="Hard hat and safety glasses ready on site"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={90}>
            <p className="eyebrow">How we operate</p>
            <h2 className="max-w-[16ch] text-[clamp(1.9rem,3.4vw,2.9rem)]">
              <TwoLine first="Safety" second="on site." />
            </h2>
            <p className="mt-6 max-w-[52ch] leading-relaxed text-muted">
              Safety affects the sequence of work, the equipment we select and the people we put on
              the job. If a task cannot be done safely, the plan changes.
            </p>
            <ul className="mt-7 grid gap-3">
              {[
                'Documented scopes before work starts',
                'Equipment checked before it reaches site',
                'Direct contact with the people doing the work',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.92rem] font-bold">
                  <span className="mt-0.5 grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-gold/20 text-gold-ink">
                    <Icon name="check" size={12} strokeWidth={2.6} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-cream-2 py-10">
        <div className="shell flex flex-wrap items-center justify-center gap-y-5">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`px-6 text-center ${index === 0 ? '' : 'border-l border-line'}`}
            >
              <strong className="block font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold leading-none tracking-tight text-ink">
                {metric.value}
              </strong>
              <span className="mt-2 block text-[0.64rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title={<TwoLine first="Any questions?" second="Ask us." />}
        text="Call us or send a short note. We will answer what we can."
      />
    </>
  )
}
