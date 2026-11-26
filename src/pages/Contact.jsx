import Icon, { WhatsappIcon } from '../components/Icons.jsx'
import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import QuoteForm from '../components/QuoteForm.jsx'
import Reveal from '../components/Reveal.jsx'
import TwoLine from '../components/TwoLine.jsx'
import { contact } from '../data/site.js'

const faqs = [
  {
    q: 'How quickly can equipment be mobilised?',
    a: 'It depends on the item, configuration and location. Send the list and dates and we will tell you what is available and when it can reach site.',
  },
  {
    q: 'Can you supply operators with the equipment?',
    a: 'Packages can include operators, maintenance, spares and standby equipment. Tell us what support the job needs.',
  },
  {
    q: 'Do you work alongside other contractors?',
    a: 'Yes. We can take a defined scope alongside other contractors and set out who does what.',
  },
  {
    q: 'What information helps you quote quickly?',
    a: 'Site location, dates, equipment list or drawings, and any site rules. Send what you have if you are not sure.',
  },
]

export default function Contact() {
  return (
    <>
      <PageMeta
        title="Contact — Rossini Oil & Gas"
        description="Talk to Rossini Oil & Gas about petroleum services, industrial construction, mechanical work, material engineering or equipment rental."
      />

      <PageHero
        image="/images/about-platform.jpg"
        current="Contact"
        eyebrow="Contact"
        title="Contact us."
        lede="Send the scope, site and dates. We will reply with what we can do and who to talk to."
      />

      <section className="section bg-white">
        <div className="shell grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Direct lines</p>
            <h2 className="text-[clamp(1.8rem,3.2vw,2.5rem)]">
              <TwoLine first="Call or" second="email." />
            </h2>
            <p className="mt-4 max-w-[44ch] leading-relaxed text-muted">
              For operational matters, the phone is the fastest way to reach us.
            </p>

            <div className="mt-8 grid gap-3">
              <a
                href={contact.phoneHref}
                className="group flex items-start gap-4 rounded border border-line bg-white p-5 transition hover:border-gold"
              >
                <span className="grid h-11 w-11 flex-none place-items-center rounded bg-gold/15 text-gold-ink">
                  <Icon name="phone" size={20} />
                </span>
                <span>
                  <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Phone
                  </span>
                  <span className="mt-1 block text-[0.95rem] font-extrabold text-ink">
                    {contact.phone}
                  </span>
                  <span className="mt-1 block text-[0.8rem] text-muted">
                    {contact.response}
                  </span>
                </span>
              </a>

              <a
                href={contact.emailHref}
                className="group flex items-start gap-4 rounded border border-line bg-white p-5 transition hover:border-gold"
              >
                <span className="grid h-11 w-11 flex-none place-items-center rounded bg-gold/15 text-gold-ink">
                  <Icon name="mail" size={20} />
                </span>
                <span>
                  <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-[0.95rem] font-extrabold text-ink">
                    {contact.email}
                  </span>
                  <span className="mt-1 block text-[0.8rem] text-muted">
                    Best for drawings, lists and scopes.
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded border border-line bg-white p-5">
                <span className="grid h-11 w-11 flex-none place-items-center rounded bg-gold/15 text-gold-ink">
                  <Icon name="clock" size={20} />
                </span>
                <span>
                  <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Office hours
                  </span>
                  <span className="mt-1 block text-[0.95rem] font-extrabold text-ink">
                    {contact.hours}
                  </span>
                  <span className="mt-1 block text-[0.8rem] text-muted">
                    New enquiries are answered the next working day.
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4 rounded border border-line bg-white p-5">
                <span className="grid h-11 w-11 flex-none place-items-center rounded bg-gold/15 text-gold-ink">
                  <Icon name="globe" size={20} />
                </span>
                <span>
                  <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                    Coverage
                  </span>
                  <span className="mt-1 block text-[0.95rem] font-extrabold text-ink">
                    {contact.location} · projects on site
                  </span>
                  <span className="mt-1 block text-[0.8rem] text-muted">
                    Share the location and we will confirm coverage.
                  </span>
                </span>
              </div>
            </div>

            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#1f8f5f] px-5 py-3 text-[0.82rem] font-extrabold text-white transition hover:brightness-110"
            >
              <WhatsappIcon className="h-4 w-4" />
              Message us on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={90}>
            <QuoteForm title="Tell us what you need" id="contact" />
            <p className="mt-4 flex items-start gap-2 text-[0.76rem] leading-relaxed text-muted">
              <Icon name="shield" size={15} className="mt-0.5 flex-none text-gold-ink" />
                This preview does not send email. Connect a form service before launch.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Practical questions</p>
            <h2 className="max-w-[14ch] text-[clamp(1.9rem,3.4vw,2.8rem)]">
              <TwoLine first="Questions" second="we get." />
            </h2>
          </Reveal>

          <Reveal delay={80} className="grid gap-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded border border-line bg-white p-5 open:border-gold/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.95rem] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-line text-gold-ink transition group-open:rotate-45">
                    <Icon name="close" size={13} strokeWidth={2.4} className="rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 max-w-[60ch] text-[0.88rem] leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
