import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand.jsx'
import Icon from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import TwoLine from '../components/TwoLine.jsx'
import { services } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageMeta
        title="Services — Rossini Oil & Gas"
        description="Petroleum industry, petroleum and gas, industrial construction, mechanical service, material engineering and oilfield equipment rental."
      />

      <PageHero
        image="/images/service-mechanical.jpg"
        current="Services"
        eyebrow="What we do"
        title="Our services."
        lede="We offer six service lines. We can take one of them or the whole scope."
      />

      <section className="section bg-white">
        <div className="shell">
          <Reveal className="flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded border border-line bg-cream-2 px-4 py-2 text-[0.78rem] font-bold text-ink transition hover:border-gold hover:bg-gold/15"
              >
                <Icon name={service.icon} size={15} className="text-gold-ink" />
                {service.title}
              </a>
            ))}
          </Reveal>

          <div className="mt-6">
            {services.map((service, index) => (
              <section
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 border-t border-line py-14 first:border-t-0 lg:py-20"
              >
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <Reveal className="overflow-hidden rounded">
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Reveal>

                  <Reveal delay={80}>
                    <p className="eyebrow">
                      Service {String(index + 1).padStart(2, '0')}
                    </p>
                    <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)]">{service.title}</h2>
                    <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{service.intro}</p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.86rem] font-semibold"
                        >
                          <Icon
                            name="check"
                            size={15}
                            strokeWidth={2.4}
                            className="mt-0.5 flex-none text-gold-ink"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to={service.slug === 'equipment-rental' ? '/equipment' : '/contact'}
                        className="btn btn-dark btn-sm"
                      >
                        {service.slug === 'equipment-rental'
                          ? 'View equipment rental'
                          : 'Discuss this service'}
                        <Icon name="arrow-up-right" />
                      </Link>
                      <Link to="/contact" className="btn btn-outline btn-sm">
                        Request a quote
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={<TwoLine first="Not sure what" second="you need?" />}
        text="Describe the job. We will tell you which services apply and what we can do."
      />
    </>
  )
}
