import { useState } from 'react'
import Icon from './Icons.jsx'
import { services } from '../data/site.js'

const initial = { name: '', company: '', email: '', phone: '', service: '', message: '' }

export default function QuoteForm({ compact = false, title = 'Ask for a quote', id = 'quote' }) {
  const [values, setValues] = useState(initial)
  const [sent, setSent] = useState(false)

  const update = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className={`quote-card ${compact ? '' : 'p-8'}`} aria-live="polite">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-ink">
          <Icon name="check" size={24} strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 text-[1.6rem]">Thanks, {values.name.split(' ')[0] || 'there'}.</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
          This preview isn't connected to email yet, so your message wasn't sent.
        </p>
        <button
          type="button"
          className="btn btn-outline btn-sm mt-6"
          onClick={() => {
            setValues(initial)
            setSent(false)
          }}
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className={`quote-card ${compact ? '' : 'p-8'}`} onSubmit={submit} aria-labelledby={`${id}-title`}>
      <div className="mb-5">
        <h3 id={`${id}-title`} className="text-[1.45rem] leading-tight">
          {title}
        </h3>
        <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
          Tell us about the job and we'll get back to you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`${id}-name`}>
            Full name
          </label>
          <input
            id={`${id}-name`}
            className="field-input"
            name="name"
            value={values.name}
            onChange={update}
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-company`}>
            Company
          </label>
          <input
            id={`${id}-company`}
            className="field-input"
            name="company"
            value={values.company}
            onChange={update}
            placeholder="Company name"
            autoComplete="organization"
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-email`}>
            Email
          </label>
          <input
            id={`${id}-email`}
            className="field-input"
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            placeholder="you@company.com"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor={`${id}-phone`}>
            Phone
          </label>
          <input
            id={`${id}-phone`}
            className="field-input"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update}
            placeholder="+44"
            autoComplete="tel"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${id}-service`}>
            What do you need?
          </label>
          <select
            id={`${id}-service`}
            className="field-input"
            name="service"
            value={values.service}
            onChange={update}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Multiple services">Multiple services</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor={`${id}-message`}>
            Scope and timeframe
          </label>
          <textarea
            id={`${id}-message`}
            className="field-input min-h-[84px] resize-y"
            name="message"
            value={values.message}
            onChange={update}
            placeholder="Site, service or equipment, and dates."
            required
          />
        </div>
      </div>

      <button type="submit" className="btn btn-dark mt-5 w-full">
        Send message
        <Icon name="arrow-up-right" />
      </button>

      <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
        We'll only use your details to reply to this enquiry.
      </p>
    </form>
  )
}
