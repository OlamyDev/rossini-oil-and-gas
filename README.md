# Rossini Oil & Gas website

A React + Vite rebuild with React Router and Tailwind CSS. Built from the agreed Rossini content and the `inspo.png` visual direction, adapted to the Rossini navy / gold / cream brand.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## Pages

- `/` — Home (hero, quote form, about, six services, equipment stage tabs, approach, contact CTA)
- `/about`
- `/services` — six service sections with anchor links
- `/equipment` — four rental stages, core fleet table, full-service package CTA
- `/contact` — contact details, enquiry form, practical FAQs
- `*` — 404 page

## Structure

```
src/
  components/   Header, Footer, PageHero, CtaBand, QuoteForm, Reveal, Icons, PageMeta
  data/site.js  all editable copy, contact details, services, stages, values, steps
  pages/        Home, About, Services, Equipment, Contact
  index.css     Tailwind theme, design-system classes, motion preferences
public/images/  logo variants and placeholder photography
```

Change wording, phone numbers, service descriptions and rental stages in `src/data/site.js`.

## Design system

- Ink `#0A1626` · Gold `#C9A24B` · Cream `#F6F1E7`
- Archivo headings · Manrope body
- Plain, direct copy and restrained styling: no serif italics, glass panels, infinite marquee or floating badges
- Responsive layouts, reduced-motion support, keyboard-accessible stage tabs, semantic landmarks.

## Before publishing — confirm these facts

The following came from the old site or the brief and still need Rossini's confirmation:

1. **Years in business** — conflicting figures were found (23+ / 25+), so no years claim is shown. Add one only if confirmed.
2. **Phone number** — `+44 7771 921072` is used; another page showed `+44 7771 021072`.
3. **WhatsApp number** — assumed to be the same mobile; confirm before putting the link live.
4. **Office address** — the old New York address looked like demo content, so no street address is shown. Add the real one when supplied.
5. **Contact form recipient** — the form is demo-only right now. Connect EmailJS / Formspree / a backend and set the recipient before launch.
6. **Photography** — Unsplash, Pexels and Wikimedia Commons (CC0 / public domain) images are placeholders. Replace with Rossini's own site and crew photos.
7. **Service wording** — the six service descriptions are written from the approved service list; have Rossini confirm the detail.
8. **Client names, testimonials, certifications and stats** — none have been invented or published. Add only with approval.

## Hosting note

The app uses `BrowserRouter`. Static hosts must rewrite all unknown paths to `index.html` (SPA fallback). If that is not available, switch to `HashRouter` in `src/main.jsx`.

No deployment has been performed.
