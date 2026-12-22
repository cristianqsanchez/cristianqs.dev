# cristianqs.dev — Portfolio v2

Personal portfolio of Cristian Quintero, Frontend Developer. Built with Astro 7 as a static site, bilingual (Spanish `/` and English `/en/`), with a sober editorial design ("Nocturno sereno") and subtle Linux/terminal details.

## Stack

- [Astro](https://astro.build) 7 (static output, i18n routing)
- Plain CSS in `src/styles/global.css`
- Self-hosted Geist and Geist Mono via `@fontsource-variable/*` (no runtime font CDN)

## Project structure

```text
/
├── design/
│   └── portfolio-v2/          # Design directions (01–03) and manifest
├── odd/
│   └── tasks/portfolio-v2.md  # Feature specs, tasks and log
├── public/
│   ├── cv/                    # cristian-quintero-es.pdf, cristian-quintero-en.pdf
│   ├── favicon.svg
│   ├── og-image-es.webp
│   ├── en/og-image-en.webp
├── src/
│   ├── components/            # Header, Hero, Experience, Projects, About, Education, Contact, Footer
│   ├── i18n/                  # es.json, en.json and getI18N helper
│   ├── layouts/Layout.astro   # Document head, fonts, global CSS, motion script
│   ├── pages/index.astro      # Spanish (/)
│   ├── pages/en/index.astro   # English (/en/)
│   ├── scripts/portfolio.ts   # Scroll reveals, word splitting, copy e-mail, topbar
│   └── styles/global.css      # Design tokens and styles
└── package.json
```

## Editing content

All visible copy lives in `src/i18n/es.json` and `src/i18n/en.json`. Keep both files with the same keys. Content is sourced from the current CVs (`public/cv/*.pdf`); update role, summary, experience, education and project descriptions there. The CV links in the hero point to the per-language PDFs in `public/cv/`.

## Motion and accessibility

- Hero lines use a masked reveal on load; sections reveal on scroll via `IntersectionObserver`.
- Headings and about paragraphs split into words only when JavaScript runs and motion is allowed.
- `prefers-reduced-motion: reduce` disables all travel and animation and renders the composed end state.
- Without JavaScript the full content stays visible and every link and button works.
- Copy e-mail buttons announce feedback through `role="status"`.

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `bun install`     | Install dependencies                        |
| `bun run dev`     | Start dev server at `localhost:4321`        |
| `bun run build`   | Build the production site to `./dist/`      |
| `bun run preview` | Preview the production build locally        |

The dev server can run in background mode: `astro dev --background` (manage with `astro dev status`, `astro dev logs`, `astro dev stop`).
