# Marc Sagarino — portfolio

Personal portfolio: a static site built with Next.js (App Router), TypeScript and Tailwind CSS. No database, CMS or backend — every page is prerendered.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint |

## Where things live

- `content/projects.ts` — all project copy, colours and links. Edit content here without touching components.
- `lib/kits.ts` — the pure stock-calculation functions behind the Wyze demo, tested in `lib/kits.test.ts`.
- `lib/site.ts` — the site's public URL, used by the sitemap, robots.txt and social preview tags.
- `components/` — one component per concern; the project switcher and the two demos are the only client components.
