import { Link } from 'react-router-dom'
import { WhatsappIcon } from './Icons.jsx'
import { contact, nav, services } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-[#07111e] text-white/70">
      <div className="absolute right-[-8rem] top-[-8rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,170,84,0.22),transparent_68%)]" aria-hidden="true" />
      <div className="shell relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_1fr] lg:py-20">
        <div>
          <img
            src="./images/logo-light.png"
            alt="Rossini Oil and Gas"
            width="1134"
            height="403"
            className="mb-6 h-14 w-auto"
          />
          <p className="max-w-[34ch] text-[1rem] leading-[1.9] text-white/62">
            Engineering support for oil and gas sites, from construction and mechanical work to
            equipment rental.
          </p>
          <a
            href={contact.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[0.88rem] font-semibold text-white transition hover:border-gold-2/50 hover:bg-white/5"
          >
            <WhatsappIcon className="h-4 w-4 text-gold-2" />
            WhatsApp us
          </a>
        </div>

        <div>
          <h2 className="mb-5 font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-white">Company</h2>
          <ul className="grid gap-3">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-[0.92rem] text-white/60 transition hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-white">Services</h2>
          <ul className="grid gap-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services#${service.slug}`}
                  className="text-[0.92rem] text-white/60 transition hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-display text-[0.95rem] font-semibold tracking-[-0.01em] text-white">Contact</h2>
          <ul className="grid gap-3 text-[0.94rem] leading-relaxed text-white/68">
            <li><a href={contact.phoneHref} className="transition hover:text-white">{contact.phone}</a></li>
            <li><a href={contact.emailHref} className="break-all transition hover:text-white">{contact.email}</a></li>
            <li>{contact.location}</li>
            <li>{contact.hours}</li>
          </ul>
        </div>
      </div>

            <div className="bg-white text-body">
        <div className="shell flex flex-col gap-4 border-t border-line py-6 text-[0.8rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Rossini Oil and Gas. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="transition hover:text-ink">Privacy Policy</Link>
            <Link to="/cookies" className="transition hover:text-ink">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
