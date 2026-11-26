import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Equipment from './pages/Equipment.jsx'
import Contact from './pages/Contact.jsx'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        else window.scrollTo(0, 0)
      })
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}

function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-cream pt-32">
      <div className="shell text-center">
        <p className="eyebrow justify-center">404</p>
        <h1 className="text-[clamp(2.4rem,5vw,4rem)]">That page is off site.</h1>
        <p className="mx-auto mt-4 max-w-[46ch] leading-relaxed text-muted">
          The page you were looking for does not exist. Head back to the home page, or talk to us
          about what you need.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-dark">
            Back to home
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollManager />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
