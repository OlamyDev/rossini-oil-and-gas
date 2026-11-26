import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import TwoLine from '../components/TwoLine.jsx'
import { rentalNeeds, stages } from '../data/site.js'

const coreFleet = [
  {
    equipment: 'Diesel generator sets',
    config: '50 kVA · 100 kVA · 150 kVA · 250 kVA',
    use: 'Site power, welding, temporary camps, maintenance and construction',
  },
  {
    equipment: 'Diesel air compressors',
    config: '185 CFM · 400 CFM · 750 CFM',
    use: 'Pneumatic tools, blasting, pipeline work and maintenance operations',
  },
  {
    equipment: 'Engine-driven welding machines',
    config: '300 A · 400 A · 500 A',
    use: 'Pipeline welding, fabrication, repairs and shutdown work',
  },
  {
    equipment: 'Hydrostatic testing pumps',
    config: 'High-pressure pump units, manifolds and test recorders',
    use: 'Flowlines, pipelines, pressure vessels, pre-commissioning and integrity testing',
  },
  {
    equipment: 'Mobile light towers',
    config: 'Diesel lighting towers and portable lighting systems',
    use: 'Night work, shutdowns, camps and remote operations',
  },
  {
    equipment: 'Sandblasting equipment',
    config: 'Blast pots, hoses, nozzles, air preparation and accessories',
    use: 'Tank maintenance, steel preparation, vessel maintenance and pipeline coating',
  },
]

export default function Equipment() {
  return (
    <>
      <PageMeta
        title="Oilfield Equipment Rental — Rossini Oil & Gas"
        description="Power, compressed air, welding, testing and surface-preparation equipment for oilfields, fabrication yards, pipelines, shutdowns and maintenance programmes."
      />

      <PageHero
        image="/images/service-generator.jpg"
        current="Equipment Rental"
        eyebrow="Oilfield equipment rental"
        title="Equipment rental."
        lede="Power, air, welding, testing and surface preparation equipment for oilfields, yards, pipelines and maintenance work."
      />

      <section className="section bg-white">
        <div className="shell">
          <Reveal className="max-w-[46rem]">
            <p className="eyebrow">A phased fleet</p>
            <h2 className="text-[clamp(2rem,3.6vw,3.1rem)]">
              <TwoLine first="The fleet is" second="added in stages." />
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              We start with equipment used across oilfields, yards, pipelines, shutdowns and
              maintenance programmes. Specialist packages follow where customer demand and partners
              justify them.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => (
              <Reveal key={stage.id} delay={index * 50}>
                <a
                  href={`#${stage.id}`}
                  className="group flex h-full flex-col rounded border border-line bg-cream-2 p-5 transition hover:border-gold hover:bg-white"
                >
                  <span className="font-display text-3xl font-extrabold leading-none tracking-tight text-gold-ink">
                    {stage.num}
                  </span>
                  <span className="mt-4 text-[0.6rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                    {stage.tab}
                  </span>
                  <h3 className="mt-1 text-[1.02rem] leading-snug">{stage.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-ink">
                    View stage
                    <Icon
                      name="arrow-right"
                      size={13}
                      className="text-gold-ink transition group-hover:translate-x-0.5"
                    />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="stage-1" className="scroll-mt-24 border-t border-line bg-cream py-16 lg:py-20">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <p className="eyebrow">Stage 01 — Core fleet</p>
              <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)]">Core Fleet</h2>
              <p className="mt-4 max-w-[44ch] leading-relaxed text-muted">{stages[0].summary}</p>
              <div className="mt-6 rounded border border-gold/25 bg-white p-5 text-[0.85rem] leading-relaxed text-ink">
                <Icon name="spark" size={18} className="mb-2 text-gold-ink" />
                {stages[0].note}
              </div>
            </Reveal>

            <Reveal delay={80} className="overflow-hidden rounded border border-line bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-[0.82rem]">
                  <thead>
                    <tr className="bg-ink text-white">
                      <th className="px-4 py-3 text-[0.62rem] font-extrabold uppercase tracking-[0.12em]">
                        Equipment
                      </th>
                      <th className="px-4 py-3 text-[0.62rem] font-extrabold uppercase tracking-[0.12em]">
                        Configurations
                      </th>
                      <th className="px-4 py-3 text-[0.62rem] font-extrabold uppercase tracking-[0.12em]">
                        Typical applications
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {coreFleet.map((row) => (
                      <tr key={row.equipment} className="border-t border-line/70 even:bg-cream-2">
                        <td className="px-4 py-3.5 font-bold text-ink">{row.equipment}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-muted">{row.config}</td>
                        <td className="px-4 py-3.5 leading-relaxed text-muted">{row.use}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {stages.slice(1).map((stage, index) => (
        <section
          key={stage.id}
          id={stage.id}
          className={`scroll-mt-24 border-t border-line py-16 lg:py-20 ${
            index % 2 === 0 ? 'bg-white' : 'bg-cream-2'
          }`}
        >
          <div className="shell">
            <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal>
                <p className="eyebrow">
                  Stage {stage.num} — {stage.tab}
                </p>
                <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)]">{stage.title}</h2>
                <p className="mt-4 max-w-[44ch] leading-relaxed text-muted">{stage.summary}</p>
                <p className="mt-5 flex items-start gap-2.5 text-[0.82rem] font-semibold text-ink">
                  <Icon name="check" size={15} strokeWidth={2.4} className="mt-0.5 flex-none text-gold-ink" />
                  {stage.note}
                </p>
              </Reveal>

              <Reveal delay={80} className="grid gap-2.5 sm:grid-cols-2">
                {stage.chips.map((chip) => (
                  <div
                    key={chip}
                    className="flex items-center gap-2.5 rounded border border-line bg-white px-3.5 py-3 text-[0.82rem] font-semibold text-ink"
                  >
                    <Icon name="check" size={14} strokeWidth={2.4} className="flex-none text-gold-ink" />
                    {chip}
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <section className="section bg-white">
        <div className="shell">
          <div className="grid items-center gap-8 rounded bg-ink p-8 text-white sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="eyebrow eyebrow-light">Need equipment on site?</p>
              <h2 className="max-w-[16ch] text-[clamp(1.7rem,3vw,2.4rem)]">
                Tell us the scope. We will confirm availability.
              </h2>
              <p className="mt-4 max-w-[46ch] leading-relaxed text-white/65">
                Send the equipment list, location and dates. We will confirm what we have, what
                needs sourcing and the cost.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-gold">
                  Request equipment
                  <Icon name="arrow-up-right" />
                </Link>
                <Link to="/services" className="btn btn-ghost">
                  See all services
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {rentalNeeds.map((need) => (
                <div
                  key={need}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-[0.8rem] font-bold"
                >
                  <Icon name="check" size={13} className="flex-none text-gold-2" />
                  {need}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={<TwoLine first="Need more than" second="equipment?" />}
        text="Packages can include people, maintenance, spares and standby equipment."
      />
    </>
  )
}
