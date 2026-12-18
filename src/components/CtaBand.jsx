import { Link } from 'react-router-dom'
import Icon from './Icons.jsx'
import { contact } from '../data/site.js'

export default function CtaBand({
  eyebrow = 'Next step',
  title = <>Let's talk about the work.</>,
  text = "Send the job details or give us a call. We will tell you what we can do.",
}) {
  return (
    <section className="section section-ink">
      <div className="shell relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h2 className="max-w-[12ch] text-[clamp(2.4rem,5vw,4.5rem)]">{title}</h2>
          <p className="mt-5 max-w-[36rem] text-[1.02rem] leading-[1.9] text-white/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3.5 lg:pb-2">
          <Link to="/contact" className="btn btn-gold">
            Talk to us
            <Icon name="arrow-up-right" />
          </Link>
          <a href={contact.phoneHref} className="btn btn-ghost">
            <Icon name="phone" />
            {contact.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
