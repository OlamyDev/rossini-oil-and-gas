import { Link } from 'react-router-dom'

export default function PageHero({ image, eyebrow, title, lede, current }) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden bg-ink pb-16 pt-40 text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={image} alt="" className="h-full w-full object-cover" />
      </div>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8,17,31,0.96), rgba(8,17,31,0.72) 58%, rgba(8,17,31,0.42)), linear-gradient(0deg, rgba(8,17,31,0.97), transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="shell relative z-10">
        <nav
          className="mb-5 flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.1em] text-white/45"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition hover:text-gold-2">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-gold-2">{current}</span>
        </nav>

        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="mt-5 max-w-[56ch] leading-relaxed text-white/75">{lede}</p>
      </div>
    </section>
  )
}
