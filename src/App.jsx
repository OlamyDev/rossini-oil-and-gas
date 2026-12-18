import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import GasToHome from './pages/GasToHome.jsx'
import OilAndGas from './pages/OilAndGas.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      })
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

const siteConfig = {
  global: {
    key: 'global',
    brand: 'ROSSINI',
    sub: 'Global Group',
    logo: './images/rossini-global-logo.jpeg',
    home: '/',
    links: [
      { to: '/#story', label: 'Our Story', hash: true },
      { to: '/#businesses', label: 'Our Businesses', hash: true },
      { to: '/#values', label: 'Values', hash: true },
    ],
    cta: { label: 'Contact the group', href: 'mailto:info@rossiniglobal.com' },
    switcher: [
      { to: '/oil-and-gas', label: 'Oil and Gas' },
      { to: '/gas-to-home', label: 'Gas to Home' },
    ],
  },
  oil: {
    key: 'oil',
    brand: 'ROSSINI',
    sub: 'Oil and Gas',
    logo: './images/logo.png',
    logoStyle: { background: '#fff', padding: '6px 8px', height: 40 },
    home: '/oil-and-gas',
    links: [
      { to: '/oil-and-gas#about', label: 'About', hash: true },
      { to: '/oil-and-gas#capabilities', label: 'Capabilities', hash: true },
      { to: '/oil-and-gas#approach', label: 'How we work', hash: true },
      { to: '/oil-and-gas#contact', label: 'Contact', hash: true },
    ],
    cta: { label: 'Talk to our team', href: 'mailto:info@rossinioilandgas.com' },
    switcher: [
      { to: '/', label: 'Rossini Global' },
      { to: '/gas-to-home', label: 'Gas to Home' },
    ],
  },
  gas: {
    key: 'gas',
    brand: 'ROSSINI',
    sub: 'Gas to Home',
    logo: './images/gas-to-home-logo.jpeg',
    logoStyle: { background: '#f8f6f1', padding: '6px 8px', height: 42 },
    home: '/gas-to-home',
    links: [
      { to: '/gas-to-home#solutions', label: 'Solutions', hash: true },
      { to: '/gas-to-home#why', label: 'Why Gas to Home', hash: true },
      { to: '/gas-to-home#everyday', label: 'For homes', hash: true },
      { to: '/gas-to-home#contact', label: 'Contact', hash: true },
    ],
    cta: { label: 'Order gas', href: 'mailto:info@gastohome.com' },
    switcher: [
      { to: '/', label: 'Rossini Global' },
      { to: '/oil-and-gas', label: 'Oil and Gas' },
    ],
  },
}

function useSite() {
  const { pathname } = useLocation()
  if (pathname.startsWith('/oil-and-gas')) return siteConfig.oil
  if (pathname.startsWith('/gas-to-home')) return siteConfig.gas
  return siteConfig.global
}

function BrandBar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const site = useSite()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header className={`brand-bar brand-bar--${site.key}`} data-solid={solid || open}>
      <div className="brand-bar-inner">
        <Link to={site.home} className="brand-mark" aria-label={`${site.brand} ${site.sub} home`}>
          <img src={site.logo} alt={site.sub} style={site.logoStyle || undefined} />
          <div className="wordmark">
            {site.brand}
            <span>{site.sub}</span>
          </div>
        </Link>

        <nav className="brand-nav" aria-label={`${site.sub} navigation`}>
          {site.links.map((l) => {
            const hash = l.to.split('#')[1]
            const targetPath = l.to.split('#')[0] || '/'
            return (
              <Link key={l.to} to={l.to} className="nav-anchor" onClick={() => {
                if (hash && pathname === targetPath) {
                  requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
                }
              }}>
                {l.label}
              </Link>
            )
          })}
          <span className="nav-divider" aria-hidden="true" />
          <div className="nav-switch">
            <span className="nav-switch-label">Group</span>
            <div className="nav-switch-menu">
              <Link to="/">Rossini Global</Link>
              <Link to="/oil-and-gas">Rossini Oil and Gas</Link>
              <Link to="/gas-to-home">Rossini Gas to Home</Link>
            </div>
          </div>
        </nav>

        <a className="brand-cta" href={site.cta.href}>
          {site.cta.label}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10"/></svg>
        </a>

        <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6 6 18"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
          </svg>
        </button>
      </div>

      {open && (
        <div className="mobile-nav">
          <p className="mobile-nav-label">{site.sub}</p>
          {site.links.map((l) => (
            <a key={l.to} href={l.to.includes('#') ? `#${l.to.split('#')[1]}` : l.to} onClick={(e) => {
              const hash = l.to.split('#')[1]
              const targetPath = l.to.split('#')[0] || '/'
              if (hash && (pathname === targetPath || (targetPath === '/' && pathname === '/'))) {
                e.preventDefault()
                setOpen(false)
                document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              } else {
                setOpen(false)
              }
            }}>
              <span>{l.label}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
            </a>
          ))}
          <div className="mobile-nav-divider" />
          <p className="mobile-nav-label">Rossini Group</p>
          <Link to="/" onClick={() => setOpen(false)}><span>Rossini Global</span><span /></Link>
          <Link to="/oil-and-gas" onClick={() => setOpen(false)}><span>Rossini Oil and Gas</span><span /></Link>
          <Link to="/gas-to-home" onClick={() => setOpen(false)}><span>Rossini Gas to Home</span><span /></Link>
          <a className="mobile-nav-cta" href={site.cta.href}><span>{site.cta.label}</span></a>
        </div>
      )}
    </header>
  )
}

function SiteFooter() {
  const site = useSite()
  return (
    <footer className={`site-footer site-footer--${site.key}`}>
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div style={{display:'flex', alignItems:'center', gap:'0.9rem', marginBottom:'1.25rem'}}>
              <img src={site.logo} alt={site.sub} style={site.logoStyle ? {...site.logoStyle, height:44} : {height:44, width:'auto'}} />
              <div style={{fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.1rem', letterSpacing:'-0.02em'}}>{site.brand} <span style={{display:'block', fontSize:'0.64rem', letterSpacing:'0.2em', color:'rgba(255,255,255,0.5)', marginTop:4, textTransform:'uppercase'}}>{site.sub}</span></div>
            </div>
            <p style={{color:'rgba(255,255,255,0.62)', lineHeight:1.9, maxWidth:'34ch', fontSize:'0.94rem'}}>
              {site.key === 'oil' ? 'Engineering and field services built for demanding energy environments.' : site.key === 'gas' ? 'Safe, dependable gas supply for homes and businesses.' : 'A group built around energy, engineering and dependable service delivery.'}
            </p>
          </div>
          <div>
            <p className="footer-title">The Group</p>
            <ul className="footer-links">
              <li><Link to="/">Rossini Global</Link></li>
              <li><Link to="/oil-and-gas">Rossini Oil and Gas</Link></li>
              <li><Link to="/gas-to-home">Rossini Gas to Home</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-title">Contact</p>
            <ul className="footer-links">
              <li><a href={site.cta.href}>{site.cta.href.replace('mailto:','')}</a></li>
              <li><a href="tel:+447771921072">+44 7771 921072</a></li>
              <li><span style={{color:'rgba(255,255,255,0.62)'}}>United Kingdom</span></li>
            </ul>
          </div>
          <div>
            <p className="footer-title">{site.key === 'global' ? 'Presence' : 'Our promise'}</p>
            <p style={{color:'rgba(255,255,255,0.62)', lineHeight:1.9, fontSize:'0.94rem', maxWidth:'30ch'}}>
              {site.key === 'oil' ? 'Clear communication, safe work and dependable delivery on every job.' : site.key === 'gas' ? 'Energy that feels simple, safe and close to home.' : 'Built to serve projects, partners and communities with care and precision.'}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {site.brand} {site.sub}. All rights reserved.</p>
          <p>{site.key === 'oil' ? 'Engineering. Delivery. Trust.' : site.key === 'gas' ? 'Safe. Reliable. Close to home.' : 'Energy. Engineering. Delivery.'}</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div>
      <ScrollManager />
      <BrandBar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oil-and-gas" element={<OilAndGas />} />
          <Route path="/gas-to-home" element={<GasToHome />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}
