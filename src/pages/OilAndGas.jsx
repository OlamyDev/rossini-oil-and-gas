import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const capabilities = [
  { n: '01', title: 'Petroleum and gas services', text: 'Support across production, processing and field operations, delivered with discipline and care.' },
  { n: '02', title: 'Industrial construction', text: 'Structural and site works built around safety, coordination and practical execution.' },
  { n: '03', title: 'Mechanical services', text: 'Installation, maintenance and repair work that keeps critical systems moving.' },
  { n: '04', title: 'Material and equipment support', text: 'The right materials and equipment, matched to the job and the site conditions.' },
]

const focus = [
  { title: 'Field ready', text: 'Teams and equipment prepared for real site conditions.' },
  { title: 'Clear communication', text: 'Straight answers, clear scope and people you can reach.' },
  { title: 'Safety led', text: 'Planning and execution shaped around safe work, every step.' },
]

export default function OilAndGas() {
  return (
    <div className="theme-oil">
      <section className="hero hero-oil">
        <div className="hero-bg">
          <img src="./images/hero-refinery.jpg" alt="" fetchPriority="high" />
          <div style={{position:'absolute', inset:0, background:'radial-gradient(ellipse 55% 60% at 72% 35%, rgba(210,169,90,0.22), transparent 62%)'}} />
          <div style={{position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(14,28,48,0.35) 0%, rgba(8,12,16,0.0) 55%)'}} />
        </div>
        <div className="hero-overlay hero-overlay-oil" />
        <div className="hero-grain" />
        <div className="hero-line" style={{left:'8%'}} />
        <div className="hero-line" style={{right:'8%'}} />

        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div style={{display:'flex', justifyContent:'space-between', gap:'2rem', alignItems:'flex-start', flexWrap:'wrap', marginBottom:'2rem'}}>
            <Reveal>
              <div style={{display:'inline-flex', alignItems:'center', gap:'0.9rem', padding:'0.65rem 1rem 0.65rem 0.65rem', border:'1px solid rgba(255,255,255,0.14)', background:'rgba(255,255,255,0.04)', backdropFilter:'blur(10px)'}}>
                <img src="./images/logo.png" alt="Rossini Oil and Gas" style={{height:44, width:'auto', background:'#fff', padding:'6px 8px'}} />
                <span style={{fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.7)'}}>A Rossini company</span>
              </div>
            </Reveal>
          </div>

          <div style={{maxWidth:980}}>
            <Reveal delay={60}>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.8rem'}}>Rossini Oil and Gas</p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="display-xl">
                Engineering
                <br />
                <span style={{color:'var(--accent-2)'}}>that delivers.</span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="lead lead-light" style={{maxWidth:'40rem', marginTop:'2rem'}}>
                We support oil and gas operations with practical engineering, construction,
                mechanical services and the equipment needed to get work done safely.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', marginTop:'2.2rem', alignItems:'center'}}>
                <a href="#capabilities" className="btn btn-primary btn-arrow">
                  Our capabilities
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
                <a href="mailto:info@rossinioilandgas.com" className="btn btn-outline-light">Talk to our team</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <div className="hero-meta">
              <div className="hero-scroll"><i aria-hidden="true"></i><span>Scroll</span></div>
              <div style={{display:'flex', gap:'2rem 3rem', flexWrap:'wrap'}}>
                {[['Oil and gas', 'Industry focused'], ['Field services', 'Built for site work'], ['24/7 availability', 'When it matters']].map(([a,b]) => (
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

      <section className="statement" id="about">
        <div className="shell">
          <div className="statement-grid">
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem'}}>Who we are</p>
              <h2 className="display-lg" style={{maxWidth:'10ch'}}>
                Built for
                <span className="serif" style={{display:'block'}}> the field.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead" style={{maxWidth:'36rem'}}>
                Rossini Oil and Gas brings engineering, construction and mechanical capability into one
                dependable team. We work with the pace and precision that oil and gas environments demand,
                without losing sight of the people behind the project.
              </p>
              <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1.75rem'}}>
                {['Engineering', 'Construction', 'Mechanical', 'Equipment support'].map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="split-visual" id="approach">
        <div className="split-media">
          <img src="./images/service-mechanical.jpg" alt="Mechanical and industrial site work" loading="lazy" />
        </div>
        <div className="split-content light">
          <Reveal>
            <p className="eyebrow" style={{marginBottom:'1.5rem'}}>How we work</p>
            <h2 style={{fontSize:'clamp(2rem,3.8vw,3.6rem)', lineHeight:1, letterSpacing:'-0.04em', maxWidth:'11ch', color:'#14171a'}}>The right hands. The right plan.</h2>
            <p className="lead" style={{marginTop:'1.6rem', maxWidth:'34rem'}}>
              Good site work comes down to preparation, clear communication and follow through. We bring
              those basics to every job, from routine support to complex scopes.
            </p>
          </Reveal>
          <div style={{marginTop:'2.2rem', display:'grid', gap:'1.25rem'}}>
            {focus.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div style={{display:'grid', gridTemplateColumns:'44px 1fr', gap:'1rem', alignItems:'start', paddingTop:'1.25rem', borderTop:'1px solid rgba(18,22,26,0.1)'}}>
                  <span style={{width:44, height:44, borderRadius:'50%', border:'1px solid rgba(18,22,26,0.14)', display:'grid', placeItems:'center', color:'#8a6830'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
                  </span>
                  <div>
                    <p style={{fontFamily:'var(--font-display)', fontSize:'1.15rem', fontWeight:600, letterSpacing:'-0.02em', color:'#14171a'}}>{f.title}</p>
                    <p style={{marginTop:'0.35rem', color:'#5f676f', lineHeight:1.8, fontSize:'0.94rem'}}>{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="statement" style={{background:'#fff'}} id="capabilities">
        <div className="shell">
          <div className="statement-grid" style={{marginBottom:'2.75rem'}}>
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem'}}>Capabilities</p>
              <h2 className="display-lg" style={{maxWidth:'11ch'}}>What we <span className="serif">bring to site.</span></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="lead" style={{maxWidth:'34rem'}}>A focused set of services designed to support projects where performance, safety and timing matter.</p>
            </Reveal>
          </div>

          <div className="rows">
            {capabilities.map((c, i) => (
              <Reveal key={c.n} delay={i * 70}>
                <div className="row-item">
                  <span className="row-num">{c.n}</span>
                  <h3 className="row-title">{c.title}</h3>
                  <p className="row-text">{c.text}</p>
                  <span className="row-arrow" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{position:'relative', minHeight:'68vh', display:'flex', alignItems:'flex-end', overflow:'hidden', background:'#111'}}>
        <div style={{position:'absolute', inset:0}}>
          <img src="./images/about-platform.jpg" alt="" loading="lazy" style={{width:'100%', height:'100%', objectFit:'cover', filter:'saturate(0.1) brightness(0.55)'}} />
        </div>
        <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(10,12,14,0.15) 0%, rgba(10,12,14,0.75) 100%)'}} />
        <div className="shell" style={{position:'relative', zIndex:2, paddingBlock:'clamp(3rem,6vw,5rem)'}}>
          <Reveal>
            <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem'}}>The standard</p>
            <h2 className="display-lg" style={{color:'#fff', maxWidth:'12ch'}}>Serious work. <span style={{color:'var(--accent-2)'}}>Done properly.</span></h2>
          </Reveal>
        </div>
      </section>

      <section className="big-cta" style={{background:'#14171a'}} id="contact">
        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div style={{display:'grid', gap:'2.5rem', alignItems:'end'}} className="statement-grid">
            <Reveal>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem'}}>Work with us</p>
              <h2 className="display-lg" style={{maxWidth:'10ch'}}>Let's talk about <span style={{color:'var(--accent-2)'}}>your project.</span></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead lead-light" style={{maxWidth:'34rem'}}>
                Tell us what you need. We will listen, ask the right questions and come back with a clear way forward.
              </p>
              <div style={{display:'flex', gap:'1rem', flexWrap:'wrap', marginTop:'2rem'}}>
                <a href="mailto:info@rossinioilandgas.com" className="btn btn-primary btn-arrow">
                  Contact Oil and Gas
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
                <a href="tel:+447771921072" className="btn btn-outline-light">+44 7771 921072</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
