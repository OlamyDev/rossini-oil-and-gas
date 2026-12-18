import PageHero from '../components/PageHero.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import { contact } from '../data/site.js'

const sections = [
  {
    title: 'What cookies are',
    text: 'Cookies are small files stored on your device when you visit a website. They help a site remember choices and understand how the site is used.',
  },
  {
    title: 'How this site uses cookies',
    text: 'This website may use essential cookies needed for basic function. If analytics or embedded services are added later, this page should be updated before launch.',
  },
  {
    title: 'Your control',
    text: 'You can accept or reject optional cookies using the cookie notice. You can also clear cookies through your browser settings at any time.',
  },
  {
    title: 'Contact',
    text: `If you have questions about cookies on this site, contact ${contact.email}.`,
  },
]

export default function Cookies() {
  return (
    <>
      <PageMeta
        title="Cookies | Rossini Oil & Gas"
        description="How Rossini Oil & Gas uses cookies and how you can manage your preferences."
      />
      <PageHero
        image="./images/service-construction.jpg"
        current="Cookies"
        eyebrow="Legal"
        title="Cookies."
        lede="Plain information about cookies and your choices."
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
      </section>
    </>
  )
}
