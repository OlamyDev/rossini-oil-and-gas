import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const businesses = [
  {
    name: 'Rossini Oil and Gas',
    to: '/oil-and-gas',
    label: 'Energy and engineering',
    text: 'Field services, engineering support and project delivery for demanding oil and gas environments.',
    image: './images/hero-refinery.jpg',
  },
  {
    name: 'Rossini Gas to Home',
    to: '/gas-to-home',
    label: 'Energy for everyday life',
    text: 'Safe gas supply, home solutions and dependable service built around comfort and trust.',
    image: './images/service-petroleum.jpg',
  },
]

const values = [
  { n: '01', title: 'Built with purpose', text: 'Every Rossini business is shaped around real needs, clear standards and work that stands up to scrutiny.' },
  { n: '02', title: 'People first', text: 'From project sites to homes, we care about the people who rely on what we deliver.' },
  { n: '03', title: 'Steady progress', text: 'We grow with intention, building businesses that can be trusted for the long term.' },
]

export default function Home() {
  return (
    <div className="theme-global">
      <section className="hero">
        <div className="hero-bg">
          <img src="./images/cta-platform.jpg" alt="" fetchPriority="high" />
        </div>
        <div className="hero-overlay" />
        <div className="hero-grain" />
        <div className="hero-line" style={{left:'8%'}} />
        <div className="hero-line" style={{left:'50%'}} />
        <div className="hero-line" style={{right:'8%'}} />

        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div style={{maxWidth:980}}>
            <Reveal>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.8rem'}}>Rossini Global Group</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display-xl">
                Energy.
                <br />
                <span style={{color:'var(--accent-2)'}}>Engineering.</span>
                <br />
                Everyday life.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <div style={{display:'grid', gap:'2rem', marginTop:'2.2rem', alignItems:'end', gridTemplateColumns:'minmax(0,1fr)'}}>
                <p className="lead lead-light" style={{maxWidth:'42rem'}}>
                  Rossini is a growing group of businesses connected by one standard: do the work well,
                  treat people right, and build something that lasts.
                </p>
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', marginTop:'2.2rem', alignItems:'center'}}>
                <a href="#businesses" className="btn btn-primary btn-arrow">
                  Explore our businesses
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
                <a href="mailto:info@rossiniglobal.com" className="btn btn-outline-light">Contact the group</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={300}>
            <div className="hero-meta">
              <div className="hero-scroll"><i aria-hidden="true"></i><span>Scroll</span></div>
              <div style={{display:'flex', gap:'2rem 3rem', flexWrap:'wrap'}}>
                {[['Two businesses', 'One shared standard'], ['Energy focus', 'From industry to home'], ['Built to grow', 'With care and precision']].map(([a,b]) => (
                  <div key={a}>
                    <p style={{fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:600, color:'#fff', letterSpacing:'-0.02em'}}>{a}</p>
                    <p style={{fontSize:'0.8rem', color:'rgba(255,255,255,0.58)', marginTop:'0.35rem'}}>{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="statement" id="story">
        <div className="shell">
          <div className="statement-grid">
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem'}}>The Rossini story</p>
              <h2 className="display-lg" style={{maxWidth:'11ch'}}>
                More than a name.
                <span className="serif" style={{display:'block'}}> A standard.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead" style={{maxWidth:'34rem'}}>
                Rossini brings together businesses that serve people in different ways, from industrial
                energy projects to the gas that powers everyday homes. What connects them is simple:
                quality work, honest relationships, and a commitment to do things properly.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="split-visual" id="businesses">
        <div className="split-media">
          <img src="./images/about-platform.jpg" alt="Industrial energy operations" loading="lazy" />
          <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(10,12,14,0.1), rgba(10,12,14,0.35))'}} />
          <div style={{position:'absolute', left:'clamp(1.5rem,4vw,3.5rem)', bottom:'clamp(1.5rem,4vw,3.5rem)', zIndex:2, color:'#fff'}}>
            <p style={{fontSize:'0.72rem', fontWeight:700, letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.66)', marginBottom:'0.8rem'}}>Our businesses</p>
            <p style={{fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,3vw,3rem)', fontWeight:700, letterSpacing:'-0.04em', lineHeight:1}}>Built for different worlds.<br /><span style={{color:'var(--accent-2)'}}>Same Rossini standard.</span></p>
          </div>
        </div>
        <div className="split-content">
          <Reveal>
            <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem'}}>The group</p>
            <h2 style={{fontSize:'clamp(2rem,3.8vw,3.6rem)', lineHeight:1, letterSpacing:'-0.04em', maxWidth:'10ch'}}>Two businesses. One direction.</h2>
            <p className="lead lead-light" style={{marginTop:'1.6rem', maxWidth:'34rem'}}>
              Each Rossini company has its own focus, its own customers and its own character. Together,
              they form a group with the range to do more.
            </p>
          </Reveal>

          <div style={{marginTop:'2.5rem', display:'grid', gap:'0'}}>
            {businesses.map((b, i) => (
              <Reveal key={b.name} delay={i * 100}>
                <Link to={b.to} className="row-item" style={{borderColor:'rgba(255,255,255,0.12)', gridTemplateColumns:'1fr auto', padding:'1.5rem 0'}}>
                  <div>
                    <p style={{fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--accent-2)', marginBottom:'0.6rem'}}>{b.label}</p>
                    <p style={{fontFamily:'var(--font-display)', fontSize:'clamp(1.35rem,2.2vw,1.9rem)', fontWeight:600, letterSpacing:'-0.03em', color:'#fff'}}>{b.name}</p>
                    <p style={{marginTop:'0.7rem', color:'rgba(255,255,255,0.62)', lineHeight:1.8, maxWidth:'36ch', fontSize:'0.92rem'}}>{b.text}</p>
                  </div>
                  <span className="row-arrow" style={{borderColor:'rgba(255,255,255,0.2)', color:'#fff'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({length: 10}).map((_, i) => (
            <span key={i} style={{display:'contents'}}>
              <span>Energy</span><span className="dot" />
              <span>Engineering</span><span className="dot" />
              <span>Gas Solutions</span><span className="dot" />
              <span>Trusted Delivery</span><span className="dot" />
            </span>
          ))}
        </div>
      </div>

      <section className="statement" style={{background:'#fff'}} id="values">
        <div className="shell">
          <Reveal>
            <p className="eyebrow" style={{marginBottom:'1.5rem'}}>What holds us together</p>
            <h2 className="display-lg" style={{maxWidth:'12ch', marginBottom:'3rem'}}>The principles <span className="serif">behind the work.</span></h2>
          </Reveal>
          <div className="cap-grid">
            {values.map((v, i) => (
              <Reveal key={v.n} delay={i * 80}>
                <div className="cap-card">
                  <span className="cap-num">{v.n}</span>
                  <div>
                    <h3 className="cap-title">{v.title}</h3>
                    <p className="cap-text">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={240}>
              <div className="cap-card" style={{background:'#14171a', borderColor:'#14171a'}}>
                <span className="cap-num" style={{color:'var(--accent-2)'}}>04</span>
                <div>
                  <h3 className="cap-title" style={{color:'#fff'}}>Ready for what comes next</h3>
                  <p className="cap-text" style={{color:'rgba(255,255,255,0.66)'}}>We are building with room to grow, welcoming new ideas, partnerships and opportunities.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="big-cta">
        <div className="big-cta-bg">
          <img src="./images/hero-refinery.jpg" alt="" loading="lazy" />
        </div>
        <div className="big-cta-overlay" />
        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div className="statement-grid" style={{display:'grid', gap:'2.5rem', alignItems:'end'}}>
            <Reveal>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem'}}>Rossini Global</p>
              <h2 className="display-lg" style={{maxWidth:'10ch'}}>Let's build <span style={{color:'var(--accent-2)'}}>something meaningful.</span></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead lead-light" style={{maxWidth:'34rem'}}>
                Whether you are looking for industrial energy support or gas solutions for the home,
                there is a Rossini team ready to listen.
              </p>
              <div style={{display:'flex', gap:'1rem', flexWrap:'wrap', marginTop:'2rem'}}>
                <a href="mailto:info@rossiniglobal.com" className="btn btn-primary btn-arrow">
                  Get in touch
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
                <Link to="/oil-and-gas" className="btn btn-outline-light">Explore Oil and Gas</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
