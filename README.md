# Harsha Vardhan — Portfolio

Personal portfolio site. Editorial/terminal split aesthetic — a design statement matching the bio line: *"fascinated by the ugly gap between research papers and production code."*

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (scroll animations)
- Lucide Icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a new GitHub repo (e.g. `harsha-portfolio`).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub.
3. Click **Import Project** → pick the repo.
4. Framework preset is auto-detected as Next.js. Click **Deploy**.
5. ~60 seconds later you get a URL like `harsha-portfolio.vercel.app`.
6. Add a custom domain if you own one (Settings → Domains).

## Add your resume

Drop your PDF into `public/` and name it `Harsha_Vardhan_Resume.pdf`. The download link in the contact section already points to that path.

## Customize

- **Projects** — edit `lib/projects.ts`. Each entry controls one card.
- **Bio copy** — `components/Hero.tsx` and `components/About.tsx`.
- **Research interests** — `components/Research.tsx`.
- **Colors** — `tailwind.config.js` (`ink`, `paper`, `accent`, etc).
- **Fonts** — `app/layout.tsx` (Google Fonts link) + `tailwind.config.js`.

## Design notes

- **Typography is the point:** Instrument Serif (display) + Geist (body) + JetBrains Mono (technical text). Three voices for the three tones the site needs.
- **Orange accent (`#ff6b35`) is deliberate** — not the default purple/violet you see on every ML portfolio. It reads as observability/alerting, which matches the anomaly-detection theme.
- **Film grain + scanline** on the hero — subtle, gives the terminal/monitoring feel without being loud.
- **Numbered chapters** (§01, §02, …) — editorial convention, treats the site like a publication not a dashboard.
- **Status dot** — mimics real-time monitoring UIs. Same blink rate as an SLO-aware status page.
