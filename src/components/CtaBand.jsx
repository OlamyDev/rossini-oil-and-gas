import { Link } from 'react-router-dom'
import Icon from './Icons.jsx'
import { contact } from '../data/site.js'

export default function CtaBand({
  eyebrow = 'Next step',
  title = (
    <>
      Get in touch.
    </>
  ),
  text = 'Call us or send the job details. We will reply with what we can do.',
}) {
  return (
    <section className="section bg-ink text-white">
      <div className="shell text-center">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h2 className="mx-auto max-w-[20ch] text-[clamp(2rem,3.8vw,3.4rem)]">{title}</h2>
        <p className="mx-auto mt-5 max-w-[52ch] leading-relaxed text-white/70">{text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link to="/contact" className="btn btn-gold">
            Contact us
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
