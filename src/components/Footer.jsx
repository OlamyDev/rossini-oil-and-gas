import { Link } from 'react-router-dom'
import Icon, { WhatsappIcon } from './Icons.jsx'
import { contact, nav, services } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#07101d] text-white/70">
      <div className="shell grid gap-10 border-t border-gold/40 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <img
            src="/images/logo-light.png"
            alt="Rossini Oil & Gas"
            width="1134"
            height="403"
            className="mb-5 h-14 w-auto"
          />
          <p className="max-w-[32ch] text-[0.86rem] leading-relaxed text-white/55">
            Integrated engineering for oil and gas: petroleum and gas, industrial construction,
            mechanical service, material engineering and equipment rental.
          </p>
          <p className="mt-5 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-gold-2">
            Energy. Engineered. For a better future.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-body text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-gold-2">
            Company
          </h2>
          <ul className="grid gap-2.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-[0.86rem] text-white/60 transition hover:text-gold-2">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-body text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-gold-2">
            Services
          </h2>
          <ul className="grid gap-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services#${service.slug}`}
                  className="text-[0.86rem] text-white/60 transition hover:text-gold-2"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-body text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-gold-2">
            Contact
          </h2>
          <ul className="grid gap-3 text-[0.84rem] leading-relaxed">
            <li className="flex items-start gap-2.5">
              <Icon name="phone" size={16} className="mt-0.5 flex-none text-gold-2" />
              <a href={contact.phoneHref} className="hover:text-gold-2">
                {contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="mail" size={16} className="mt-0.5 flex-none text-gold-2" />
              <a href={contact.emailHref} className="break-all hover:text-gold-2">
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="pin" size={16} className="mt-0.5 flex-none text-gold-2" />
              <span>{contact.location} · delivering on site</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="clock" size={16} className="mt-0.5 flex-none text-gold-2" />
              <span>{contact.hours}</span>
            </li>
          </ul>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded border border-white/20 px-4 py-2 text-[0.8rem] font-bold text-white transition hover:border-gold-2"
          >
            <WhatsappIcon className="h-4 w-4 text-gold-2" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="bg-white text-body">
        <div className="shell flex flex-col gap-2 border-t border-line py-6 text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rossini Oil &amp; Gas. All rights reserved.</p>
          <p>Petroleum &amp; gas · Industrial construction · Equipment rental</p>
        </div>
      </div>
    </footer>
  )
}
