import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icons.jsx'
import { contact, nav } from '../data/site.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell relative">
        <div className="nav-shell">
          <Link to="/" className="brand flex-none" aria-label="Rossini Oil & Gas — home">
            <img src="/images/logo.png" alt="Rossini Oil & Gas" width="1134" height="403" />
          </Link>

          <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                data-active={isActive(item.to)}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href={contact.phoneHref} className="flex items-center gap-2 text-[0.82rem] font-extrabold text-ink">
              <Icon name="phone" size={15} className="text-gold-ink" />
              {contact.phone}
            </a>
            <Link to="/contact" className="btn btn-gold btn-sm">
              Get a quote
              <Icon name="arrow-up-right" />
            </Link>
          </div>

          <button
            type="button"
            className="ml-auto grid h-11 w-11 place-items-center rounded border border-line bg-white text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} strokeWidth={2} />
          </button>
        </div>

        <div
          id="mobile-nav"
          className={`absolute inset-x-0 top-[calc(100%+0.5rem)] rounded border border-line bg-white p-3 transition duration-300 lg:hidden ${
            open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <nav aria-label="Mobile navigation" className="grid">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded px-4 py-3 text-sm font-bold transition ${
                  isActive(item.to) ? 'bg-cream text-ink' : 'text-body hover:bg-cream-2'
                }`}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-2 grid gap-2 border-t border-line pt-3">
            <a href={contact.phoneHref} className="flex items-center gap-2 px-4 py-2 text-sm font-extrabold text-ink">
              <Icon name="phone" size={16} className="text-gold-ink" />
              {contact.phone}
            </a>
            <Link to="/contact" className="btn btn-gold">
              Get a quote
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
