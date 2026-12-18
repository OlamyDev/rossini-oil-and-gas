import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import { contact } from '../data/site.js'

const sections = [
  {
    title: 'What we collect',
    text: 'When you use the contact form, we collect the details you choose to share, such as your name, company, email address, phone number and project message. This preview site does not send that form by email yet.',
  },
  {
    title: 'How we use your information',
    text: 'We use enquiry details to respond to your request, discuss scope, and provide information about our services or equipment availability. We do not sell your personal information.',
  },
  {
    title: 'Sharing',
    text: 'Information may be shared only when needed to respond to your enquiry or operate the website, for example with a hosting or form service provider once the live form is connected.',
  },
  {
    title: 'Your choices',
    text: `You can ask us to update or remove your enquiry details by contacting ${contact.email}.`,
  },
]

export default function Privacy() {
  return (
    <>
      <PageMeta
        title="Privacy Policy | Rossini Oil & Gas"
        description="How Rossini Oil & Gas handles personal information shared through enquiries."
      />
      <PageHero
        image="./images/about-platform.jpg"
        current="Privacy Policy"
        eyebrow="Legal"
        title="Privacy policy."
        lede="A clear summary of how we handle information you share with us."
      />
      <section className="section bg-white">
        <div className="shell grid gap-6 lg:grid-cols-2">
          {sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 60} className="surface-card p-7 sm:p-8">
              <p className="text-[0.74rem] font-bold uppercase tracking-[0.16em] text-gold-ink">0{index + 1}</p>
              <h2 className="mt-4 text-[1.7rem]">{section.title}</h2>
              <p className="mt-4 text-[0.98rem] leading-[1.9] text-muted">{section.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="shell mt-8">
          <Reveal className="rounded-[1.5rem] border border-line bg-cream-2 p-7 sm:p-8">
            <p className="text-[0.98rem] leading-[1.9] text-muted">
              Questions about privacy? Contact us at <a href={contact.emailHref} className="font-semibold text-ink underline decoration-gold/60 underline-offset-4">{contact.email}</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
