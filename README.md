# Gaurang Kumbhar, portfolio

Source code for my personal portfolio website.

**Live site: https://gaurang-kumbhar.vercel.app**

I am an AI and machine learning engineer (MSc Computing, Artificial Intelligence, Dublin City University). The site presents my projects as case studies that state the result, how it was evaluated and the known limits.

## Design

A "lab notebook" identity: numbered sections, a serif and monospace type pairing, and an **Evidence Ledger** on every project (Result, How it was evaluated, Known limits). Skills are tagged by the evidence behind them, not by percentages. Motion is CSS only (word-rise headline, scroll reveals, a snake-shaped method pipeline, a circular theme-switch reveal) and switches off for visitors who prefer reduced motion. The page also works with JavaScript disabled.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Self-hosted fonts (Inter, Fraunces, JetBrains Mono) through Fontsource
- No analytics, no tracking, no external requests at runtime

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Where the content lives

| What | File |
|---|---|
| Name, email, links, site URL | `src/lib/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Skills and evidence tiers | `src/data/skills.ts` |
| Experience, education, research | `src/components/Experience.tsx`, `Education.tsx`, `Research.tsx` |
| CV download | `public/Gaurang-Kumbhar-CV.pdf` |

Adding a project means adding one object to `PROJECTS`. Its page, card, sitemap entry and metadata are generated from it.

## Deploy

Import the repository into [Vercel](https://vercel.com/new) (Hobby plan, free). No settings are needed: the framework is detected and the site address is read from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. To use a custom domain, add it in Vercel and set `NEXT_PUBLIC_SITE_URL` to it.

## Quality checks (production build)

Lighthouse: 100 for accessibility, best practices and SEO on desktop, 93 to 100 for performance on mobile. axe-core: no WCAG 2.1 AA violations in light or dark theme.

## Licence

Code is under the MIT licence (see `LICENSE`). The written content, project descriptions and CV are my own and are not licensed for reuse.
