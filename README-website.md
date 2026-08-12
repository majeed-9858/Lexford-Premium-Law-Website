# Lexford Law Associates — premium law-firm website

A fully responsive, heavily animated marketing site for a fictional international law firm,
built as a front-end demonstration. React + Vite + TypeScript + Tailwind CSS, with Framer
Motion for interface animation and GSAP (loaded on demand) for scroll-driven footer detail.

> **Demonstration content.** Lexford Law Associates is not a real firm. Attorneys, case
> results, testimonials and statistics are illustrative. Photography is licensed from Pexels;
> the people pictured are models and do not endorse anything shown here.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
npm run typecheck  # tsc --noEmit
```

Node 20+ recommended. Photography streams from the Pexels CDN and fonts from Google Fonts,
so the site needs outbound network access to render as designed.

## Structure

```
src/
├── animations/      shared Framer Motion variants, easing and viewport thresholds
├── components/      reusable UI — header, footer, cursor, buttons, cards, form, image
│   └── cards/       practice, attorney, blog and case-result cards
├── data/            all content: images registry, practice areas, attorneys, cases,
│                    testimonials, blog posts, FAQs, site configuration
├── hooks/           media queries, reduced motion, scroll lock, count-up
├── pages/           one file per route, lazily imported by App.tsx
├── sections/        home-page compositions built from components
└── App.tsx          routing, page transitions, layout chrome
```

Content lives entirely in `src/data`. Adding an attorney, practice area or article is a data
edit — no component changes required, and the routes, navigation, sitemap entries and related
sections pick it up.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — hero, stats, practice areas, about, case results, attorneys, testimonials, blog, FAQ, CTA |
| `/about` | Firm story, mission/vision/values, history timeline, approach, team |
| `/practice-areas` | All eight practice groups |
| `/practice-areas/:slug` | Overview, services, why choose us, team, case results, FAQ |
| `/attorneys` | Team grid |
| `/attorneys/:slug` | Editorial profile — biography, education, admissions, matters |
| `/case-results` | Animated category filtering, case detail dialog |
| `/testimonials` | Draggable carousel plus full grid |
| `/blog` | Featured article and filterable archive |
| `/blog/:slug` | Full article with share row and related reading |
| `/contact` | Consultation form, office details, map panel, FAQ |
| `/legal/:slug` | Privacy policy, terms, disclaimer, photography credits |

## Animation system

* **Cinematic hero** — GSAP runs a looping timeline that crossfades four photographs
  while each drifts and scales beneath the fade, so the hero reads as footage rather than
  a still. No `<video>`, no megabytes of buffering: the frames are the same responsive
  Pexels images used elsewhere. The timeline pauses when the hero scrolls out of view or
  the tab is hidden, and a reduced-motion visitor gets a single still image.
* **Page transitions** — fade with a short vertical drift via `AnimatePresence` in `App.tsx`.
* **Scroll reveal** — one `Reveal` component (fade / up / scale / blur / left / right) and a
  `StaggerGroup` parent, so thresholds and easing never drift between sections.
* **Magnetic buttons** — CTAs drift toward the cursor and spring back; desktop pointers only.
* **Custom cursor** — a precise dot with a trailing gold ring that expands over interactive
  elements; mounted only for fine pointers.
* **Counters, accordions, carousel, filters** — all driven from the same easing curve
  (`cubic-bezier(0.22, 1, 0.36, 1)`).
* **GSAP + ScrollTrigger** — beyond the hero sequence, it scrubs the about-section
  photograph against the scroll and draws the footer's gold column rules on entry.
  `src/animations/gsap.ts` imports and registers the library once, on demand.

Every one of these checks `prefers-reduced-motion` and degrades to a static equivalent —
the cursor and magnetic effects do not mount at all, reveals render in place, and the
preloader is skipped.

## Performance

* Route-level code splitting (`React.lazy`), with vendor chunks split for React, Framer
  Motion and GSAP.
* Pexels images requested at the width each layout needs, with a `srcSet` from 480–1920,
  `sizes` hints, lazy loading below the fold and a blur-up transition.
* GSAP and ScrollTrigger are dynamically imported by the footer, so they stay out of the
  initial payload.
* No analytics, tracking or third-party embeds — the map is hand-drawn SVG.

## Accessibility

Semantic landmarks and one `<h1>` per page, a skip link, visible gold focus rings, labelled
form fields with inline errors and `role="alert"`, `aria-expanded`/`aria-controls` on the menu
and accordion, alt text on every photograph, and reduced-motion support throughout.

## Deployment

Static output in `dist/`. `public/_redirects` (Netlify) and `vercel.json` provide the SPA
fallback so deep links resolve; `public/sitemap.xml` and `public/robots.txt` are included.
Update `site.url` in `src/data/site.ts` to change the canonical host.
