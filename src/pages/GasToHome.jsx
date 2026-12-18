import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'

const offers = [
  { n: '01', title: 'Gas for homes', text: 'Reliable gas supply that keeps households running safely and comfortably.' },
  { n: '02', title: 'Business supply', text: 'Steady support for businesses that depend on gas for daily operations.' },
  { n: '03', title: 'Cylinders and equipment', text: 'Quality cylinders, accessories and equipment for safe use and easy handling.' },
  { n: '04', title: 'Delivery and support', text: 'A service experience built around convenience, care and quick response.' },
]

const promises = [
  { title: 'Safe by design', text: 'Safety is not an extra. It is built into how we supply, handle and support every customer.' },
  { title: 'Made for everyday life', text: 'We make gas simple, accessible and dependable for the people who use it every day.' },
  { title: 'Service you can feel', text: 'Friendly, responsive support from a team that respects your time and your home.' },
]

export default function GasToHome() {
  return (
    <div className="theme-gas">
      <section className="hero hero-gas">
        <div className="hero-bg">
          <img src="./images/service-petroleum.jpg" alt="" fetchPriority="high" />
          <div style={{position:'absolute', inset:0, background:'radial-gradient(ellipse 55% 55% at 68% 38%, rgba(143,211,179,0.22), transparent 60%)'}} />
          <div style={{position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(40,35,24,0.25) 0%, rgba(20,35,29,0.0) 55%)'}} />
        </div>
        <div className="hero-overlay hero-overlay-gas" />
        <div className="hero-grain" />

        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div style={{display:'flex', justifyContent:'space-between', gap:'2rem', alignItems:'flex-start', flexWrap:'wrap', marginBottom:'2rem'}}>
            <Reveal>
              <div style={{display:'inline-flex', alignItems:'center', gap:'0.9rem', padding:'0.65rem 1rem 0.65rem 0.65rem', border:'1px solid rgba(255,255,255,0.14)', background:'rgba(255,255,255,0.04)', backdropFilter:'blur(10px)'}}>
                <img src="./images/gas-to-home-logo.jpeg" alt="Rossini Gas to Home" style={{height:48, width:'auto', background:'#f8f6f1', padding:'6px 8px'}} />
                <span style={{fontSize:'0.7rem', fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', color:'rgba(255,255,255,0.7)'}}>A Rossini company</span>
              </div>
            </Reveal>
          </div>

          <div style={{maxWidth:980}}>
            <Reveal delay={60}>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.8rem', color:'rgba(215,240,230,0.78)'}}>Rossini Gas to Home</p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="display-xl">
                Energy that feels
                <br />
                <span style={{color:'#d7f0e6'}}>close to home.</span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="lead lead-light" style={{maxWidth:'40rem', marginTop:'2rem'}}>
                Safe, dependable gas supply for homes and businesses. Rossini Gas to Home brings warmth,
                comfort and peace of mind to everyday life.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div style={{display:'flex', flexWrap:'wrap', gap:'1rem', marginTop:'2.2rem', alignItems:'center'}}>
                <a href="#solutions" className="btn btn-primary btn-arrow" style={{background:'#8fd3b3', color:'#102018'}}>
                  Explore our solutions
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
                <a href="mailto:info@gastohome.com" className="btn btn-outline-light">Get in touch</a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320}>
            <div className="hero-meta">
              <div className="hero-scroll"><i aria-hidden="true"></i><span>Scroll</span></div>
              <div style={{display:'flex', gap:'2rem 3rem', flexWrap:'wrap'}}>
                {[['Home supply', 'Gas you can rely on'], ['Safe handling', 'Care in every delivery'], ['Friendly support', 'Here when you need us']].map(([a,b]) => (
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

      <section className="statement" style={{background:'#fbf9f5'}} id="about">
        <div className="shell">
          <div className="statement-grid">
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem', color:'#6b8f7f'}}>A simpler way to get gas</p>
              <h2 className="display-lg" style={{maxWidth:'11ch'}}>
                Comfort,
                <span className="serif" style={{display:'block', color:'#6f8d7d'}}> delivered.</span>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead" style={{maxWidth:'36rem'}}>
                Gas to Home is built around the moments that matter: a warm meal, a hot shower, a business
                that keeps running. We make gas supply feel simple, safe and human.
              </p>
              <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1.75rem'}}>
                {['Homes', 'Businesses', 'Safe supply', 'Dependable service'].map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="split-visual" id="why">
        <div className="split-content" style={{background:'#1a2a24', color:'#fff'}}>
          <Reveal>
            <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem', color:'rgba(215,240,230,0.72)'}}>Why Gas to Home</p>
            <h2 style={{fontSize:'clamp(2rem,3.8vw,3.6rem)', lineHeight:1, letterSpacing:'-0.04em', maxWidth:'10ch'}}>Made for real life.</h2>
            <p className="lead lead-light" style={{marginTop:'1.6rem', maxWidth:'34rem'}}>
              We believe energy for the home should come with confidence. That means quality products,
              careful handling and people who genuinely care.
            </p>
          </Reveal>
          <div style={{marginTop:'2.2rem', display:'grid', gap:'1.25rem'}}>
            {promises.map((f, i) => (
              <Reveal key={f.title} delay={i * 90}>
                <div style={{display:'grid', gridTemplateColumns:'44px 1fr', gap:'1rem', alignItems:'start', paddingTop:'1.25rem', borderTop:'1px solid rgba(255,255,255,0.12)'}}>
                  <span style={{width:44, height:44, borderRadius:'50%', border:'1px solid rgba(143,211,179,0.3)', display:'grid', placeItems:'center', color:'#8fd3b3'}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
                  </span>
                  <div>
                    <p style={{fontFamily:'var(--font-display)', fontSize:'1.15rem', fontWeight:600, letterSpacing:'-0.02em', color:'#fff'}}>{f.title}</p>
                    <p style={{marginTop:'0.35rem', color:'rgba(255,255,255,0.66)', lineHeight:1.8, fontSize:'0.94rem'}}>{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="split-media">
          <img src="./images/service-generator.jpg" alt="Gas equipment and supply" loading="lazy" style={{filter:'saturate(0.25) brightness(0.84) sepia(0.08)'}} />
          <div style={{position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(26,42,36,0.05), rgba(26,42,36,0.25))'}} />
        </div>
      </section>

      <section className="statement" style={{background:'#fff'}} id="solutions">
        <div className="shell">
          <div className="statement-grid" style={{marginBottom:'2.75rem'}}>
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem', color:'#6b8f7f'}}>Our solutions</p>
              <h2 className="display-lg" style={{maxWidth:'10ch'}}>Gas, made <span className="serif" style={{color:'#6f8d7d'}}>easy.</span></h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="lead" style={{maxWidth:'34rem'}}>Everything you need for safe, reliable gas supply, whether at home or at work.</p>
            </Reveal>
          </div>

          <div className="cap-grid">
            {offers.map((o, i) => (
              <Reveal key={o.n} delay={i * 80}>
                <div className="cap-card" style={{background:'#fbfaf7'}}>
                  <span className="cap-num" style={{color:'#6b8f7f'}}>{o.n}</span>
                  <div>
                    <h3 className="cap-title">{o.title}</h3>
                    <p className="cap-text">{o.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{position:'relative', padding:'clamp(4.5rem,8vw,7rem) 0', background:'#eef5f1', overflow:'hidden'}} id="everyday">
        <div className="shell">
          <div style={{display:'grid', gap:'2.5rem', alignItems:'center'}} className="statement-grid">
            <Reveal>
              <p className="eyebrow" style={{marginBottom:'1.5rem', color:'#6b8f7f'}}>For homes and businesses</p>
              <h2 className="display-lg" style={{maxWidth:'11ch'}}>The energy behind <span className="serif" style={{color:'#6f8d7d'}}>your everyday.</span></h2>
              <p className="lead" style={{marginTop:'1.6rem', maxWidth:'34rem'}}>
                From the kitchen to the workplace, Rossini Gas to Home is here to make energy one less thing to worry about.
              </p>
              <div style={{marginTop:'2rem'}}>
                <a href="mailto:info@gastohome.com" className="btn btn-dark btn-arrow">
                  Reach out to us
                  <svg className="arr" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M7 7h10v10"/></svg>
                </a>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="img-frame" style={{borderRadius:'2px', aspectRatio:'4/5', background:'#d9e5dd'}}>
                <img src="./images/about-worker.jpg" alt="Rossini service" loading="lazy" style={{width:'100%', height:'100%', objectFit:'cover', filter:'saturate(0.2) brightness(0.92)'}} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="big-cta" style={{background:'#1a2a24'}} id="contact">
        <div className="big-cta-bg">
          <img src="./images/cta-platform.jpg" alt="" loading="lazy" style={{filter:'saturate(0.1) brightness(0.35) sepia(0.15)'}} />
        </div>
        <div className="big-cta-overlay" style={{background:'linear-gradient(90deg, rgba(20,35,29,0.90) 0%, rgba(20,35,29,0.66) 45%, rgba(20,35,29,0.35) 100%)'}} />
        <div className="shell" style={{position:'relative', zIndex:2}}>
          <div className="statement-grid" style={{display:'grid', gap:'2.5rem', alignItems:'end'}}>
            <Reveal>
              <p className="eyebrow eyebrow-light" style={{marginBottom:'1.5rem', color:'rgba(215,240,230,0.72)'}}>Get started</p>
              <h2 className="display-lg" style={{maxWidth:'10ch'}}>Bring Rossini <span style={{color:'#d7f0e6'}}>home.</span></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="lead lead-light" style={{maxWidth:'34rem'}}>
                Ready for a gas supply you can trust? Get in touch and we will help you find the right solution.
              </p>
              <div style={{display:'flex', gap:'1rem', flexWrap:'wrap', marginTop:'2rem'}}>
                <a href="mailto:info@gastohome.com" className="btn btn-primary btn-arrow" style={{background:'#8fd3b3', color:'#102018'}}>
                  Contact Gas to Home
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
