import { Link } from 'react-router-dom'

export default function PageHero({ image, eyebrow, title, lede, current }) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-[#07111e] pb-16 pt-40 text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={image} alt="" className="h-full w-full object-cover scale-[1.02] saturate-[0.7] brightness-[0.68]" />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 45% 55% at 75% 35%, rgba(212,170,84,0.20), transparent 60%), linear-gradient(100deg, rgba(5,12,22,0.92) 0%, rgba(7,17,30,0.72) 45%, rgba(7,17,30,0.30) 100%), linear-gradient(0deg, rgba(5,12,22,0.96) 0%, rgba(5,12,22,0.0) 55%)',
        }}
        aria-hidden="true"
      />
      <div className="hero-orb hero-orb-a" aria-hidden="true" style={{ top: '16%', right: '10%', width: 260, height: 260 }} />

      <div className="shell relative z-10">
        <nav
          className="mb-7 flex items-center gap-2 text-[0.72rem] font-semibold tracking-[0.08em] uppercase text-white/50"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <span aria-hidden="true" className="text-gold-2">/</span>
          <span className="text-white/85">{current}</span>
        </nav>

        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="page-title max-w-[12ch]">{title}</h1>
        <p className="mt-6 max-w-[40rem] text-[1.02rem] leading-[1.9] text-white/72">{lede}</p>
      </div>
    </section>
  )
}
