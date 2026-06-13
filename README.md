# Abhi Pandey — Portfolio (React + Vite)

A minimalist, futuristic portfolio for **Abhi Pandey — Agentic AI Engineer · Healthcare**.
Black / white / orange system with a live galaxy-ink canvas hero, full-page meteor field,
cursor glow, scramble-decode section labels, count-up stats, cinematic entrance, a tech
ribbon, and section reveal animations. Converted from the Claude Design HTML/CSS/JS prototype
into a component-structured React app.

## Stack

- **React 18** + **Vite 5**
- Plain CSS (design tokens in `src/styles/styles.css`, components in `src/styles/components.css`)
- Canvas animations (flow-field ink + meteors), IntersectionObserver reveals

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  main.jsx                 # entry, mounts <App> and imports global CSS
  App.jsx                  # shell: nav, scroll progress, effects, sections
  data/portfolio.js        # all content (profile, experience, products, skills, certs)
  hooks/useReveal.js       # IntersectionObserver scroll-reveal
  styles/                  # styles.css (tokens) + components.css
  components/
    Nav.jsx, Hero.jsx, ScrollProgress.jsx
    effects/               # InkCanvas, MeteorField, CursorGlow, Marquee,
                           # StatValue (count-up), Enhancements (spotlight + scramble)
    sections/              # About, Experience, Products, Skills, Certs, Contact,
                           # SectionHead, Glyph
public/
  Abhi_Pandey_Resume.pdf   # linked from hero/nav/contact
```

All motion is `prefers-reduced-motion` aware.

## Deploy to Vercel

The repo is configured for zero-touch Vercel deploys via `vercel.json` — no dashboard
settings to fill in.

**Option A — Git (recommended):** push to GitHub/GitLab/Bitbucket, then "Add New Project"
in Vercel and import the repo. Vercel reads `vercel.json` and ships it. Every push to the
default branch becomes a production deploy; PRs get preview URLs automatically.

**Option B — CLI:**

```bash
npm i -g vercel
vercel          # first run links/creates the project
vercel --prod   # production deploy
```

### What `vercel.json` handles for you

- **Framework / build** — `vite`, `npm run build`, output `dist/` (explicit, so detection
  can never drift).
- **SPA rewrites** — any non-asset path falls back to `index.html`, so deep links and any
  future client-side routing work without 404s.
- **Immutable caching** — Vite content-hashes filenames, so `/assets/*` and other static
  files are served with `max-age=31536000, immutable`; `index.html` stays uncached so new
  deploys go live instantly.
- **Security headers** — `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`.
- **Node version** — pinned via `.nvmrc` (20) and `engines` in `package.json`.

No environment variables are required.
