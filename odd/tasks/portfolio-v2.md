# Portfolio v2 — visual redesign

Feature branch: `v2`. Bilingual static portfolio (Astro 7) for Cristian Quintero, redesigned with a sober editorial style inspired by https://mafiatuitera.com/#top and text animations. Push, PR and merge remain the user's decisions.

## Specs

S1. All work stays on the existing branch `v2`; never push, open a PR, or merge.
S2. Visual language: sober editorial style inspired by https://mafiatuitera.com/#top — monochrome paper/ink palette, 1px hairline rules, Geist Sans + Geist Mono (self-hosted via npm, no runtime CDN), mono uppercase kickers, oversized tight-tracked headings with a muted second line, editorial grid.
S3. Text animations: masked line reveal on load, staggered scroll reveal (IntersectionObserver), hover text transitions, and a technology ticker only if the chosen direction includes it; all motion respects `prefers-reduced-motion: reduce` and content stays readable and operable without JS.
S4. Content preserved verbatim from the old site (main commit `2885bef` `src/i18n/es.json` and `en.json`): hero ("Hola, soy Cristian" / "Desarrollador Frontend" / description), 3 experience entries, 5 projects with their real links and stacks, 3 about-me paragraphs with highlights, social links (LinkedIn `https://LinkedIn.com/in/cristianqs`, Curriculum `https://res.cloudinary.com/digoaunp1/image/upload/v1706762046/cv.pdf`, GitHub `https://github.com/cristianqsanchez`), email `cristianquintero316@gmail.com` with copy-to-clipboard and mailto actions.
S5. Bilingual routes `/` (es default) and `/en/` with a language switcher that preserves the current path; per-locale title, description and Open Graph/Twitter meta; favicon restored.
S6. Accessibility: semantic landmarks, WCAG AA contrast, visible keyboard focus, no hover-only information or controls, touch targets adequate on mobile.
S7. `bun run build` (astro build) succeeds with no errors; reduced-motion path renders the composed end state.
S8. Subtle Linux/terminal personal touch (user is a Linux and terminal enthusiast): terminal prompt details, `~/` path labels, blinking caret, minimal penguin mark — subtle enough that non-technical visitors just see clean structure, never blocking readability or navigation.
S9. Content refresh from the user's current CVs (`es.cristian-quintero.pdf` and `en.cristian-quintero.pdf` in Downloads): role `Desarrollador FullStack` / `FullStack Developer`; summary `+2 años de experiencia` / `+2 years of experience`; experience entries Scosda (`Octubre 2024 - Octubre 2026` / `October 2024 - October 2026`, per user decision using the English CV dates in both languages), Freelancer (`Febrero 2024 - Noviembre 2024` / `February 2024 - November 2024`), Pragma (`Junio 2023 - Diciembre 2023` / `June 2023 - December 2023`) with their key accomplishments (including the 4 Lambda services refactor in both languages); new Formación/Education section with skills (C#, .NET, JavaScript, ReactJS, NodeJS, Linux plus soft skills), two education entries and languages; CV links point to the shipped PDFs `/cv/cristian-quintero-es.pdf` and `/cv/cristian-quintero-en.pdf`; the phone number is not published on the page (user decision). Supersedes S4 for role, summary, meta copy and experience; projects and About-me narrative remain from `2885bef`.

## Tasks

T1 Design directions — `design/portfolio-v2/` (3 artboards + `design.json`) and canvas opened. Route: inline.
T2 Direction choice and copy decision from the user. Route: Ask.
T3 Baseline and asset recovery from `2885bef` (favicon, OG images, project screenshots, i18n, icons) on `v2`. Route: inline.
T4 Implement the chosen direction in Astro (layout, i18n routes, sections, animations, meta). Route: inline or single writer.
T5 Verification: build, rendered markup checks, reduced-motion check, contrast/landmarks review. Route: inline.
T6 Work-unit commits on `v2` and close. Route: inline.

## Log

L1 (user, verbatim): "este es mi portfolio https://cristianqs-dev.vercel.app/ hace algunos años no lo toco, me gustaria darle una update visual a esta pagina que me gusta https://mafiatuitera.com/#top con animaciones en los textos y estilo sobrio me gustaria tenerlo en esta nueva branch v2"

L2 (agent evidence): design directions created in `design/portfolio-v2/`: `01-papel-editorial.html`, `02-nocturno-sereno.html`, `03-indice-tipografico.html`, manifest `design.json`; canvas opened at `http://127.0.0.1:45003/DwLBabvEOc7T97v01GaZtTU_ssTRepo9/d/portfolio-v2/`. T1 and T2 done. Awaiting user direction choice and copy decision before implementation.

L3 (user, verbatim): "antes de elegir un diseño me gustaria tambien darle el toque personal de que soy muy aficionado a linux y a la terminal, algunos detalles sutiles ya que seguramente no siempre lo vea gente tecnica"

L4 (agent action): added S8; updated all three artboards with subtle terminal/Linux details (prompt overlays, `~/` paths, blinking cursor, minimal penguin mark, shell-command section labels, tmux-like footer clock in 03) and refreshed the canvas. T1 reopened until the update is complete.

L5 (user decision): direction "02 Nocturno sereno" chosen; content decision "Lo actualizo yo luego" — keep existing copy verbatim and the user will update texts/dates later. Chosen artboard: `design/portfolio-v2/02-nocturno-sereno.html` (others are alternatives).

L6 (agent evidence): implemented Nocturno sereno in Astro on `v2`: restored favicon + OG images + `src/i18n/{es,en}.json` from `2885bef` (existing strings preserved, additive keys only); installed `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`; added `src/styles/global.css`, `src/scripts/portfolio.ts`, layout/components (`Header`, `Hero`, `Experience`, `Projects`, `About`, `Contact`, `Footer`, `Portfolio`, `OgMetaTags`), pages `/` and `/en/`, and i18n routing in `astro.config.mjs`. Removed starter `Welcome.astro` and starter assets. `--faint` lightened to `#7b7b81` for AA contrast on small labels. `bun run build` passes: 2 pages (`/index.html`, `/en/index.html`), inline script emitted, fonts bundled. Dev server checks `/` and `/en/` return 200.

L7 (agent verification):
- `bun run build` passes (2 pages, static output); fonts, favicon and per-locale OG images present in `dist/`.
- Rendered ES and EN HTML verified: `lang` attribute, titles, canonical, `og:image` per locale (`/og-image-es.webp`, `/en/og-image-en.webp`), unique ids, 9 external links, 4 mailto links, 2 copy-email buttons with `type="button"` and aria labels.
- JS path: word split applied (101 `.w` spans), script inlined; `.js` class not applied under `prefers-reduced-motion: reduce` and no word spans are created, so the static composed state renders.
- Headless Chromium (1440x900, 1440x3000, 390x844): rendered pages have content across all section bands (hero, experiencia, proyectos, sobre mí, contacto) and mobile viewport, no blank reveal states.
- Copy e-mail fallback path implemented (`navigator.clipboard` with legacy `execCommand` fallback); status announced via `role="status"`.
- Work-unit commits on `v2` (rebuilt into review-sized slices after the native reviewer rejected the accumulated branch for exceeding its lens context budget):
  - `1610b9d` docs(design): direction 01 + tracking (524 lines)
  - `0485883` docs(design): direction 02 (379 lines)
  - `5b5fabe` docs(design): direction 03 (381 lines)
  - `ddd4020` chore(v2): remove v1 components and utilities (975 lines)
  - `38b6b6d` chore(v2): remove v1 tooling, public screenshots and config (54 lines; native review lineage `review-7de56e2b9f82e601`, high tier, risk lens, **approved** and acknowledged/burned)
  - `52e10b4` chore(v2): configure Astro 7 i18n and Geist fonts (637 lines)
  - `4efb90a` feat(styles): Nocturno sereno tokens and styles (735 lines)
  - `b3d16fd` feat(i18n): bilingual content with terminal labels (66 lines)
  - `fd84f7c` feat(motion): layout, meta tags and reveal/copy script (177 lines)
  - `1cd0e56` feat(ui): header, hero, footer and bilingual routes (201 lines)
  - `f931904` feat(ui): experience, projects, about and contact sections (197 lines)
  - `7a51aac` docs: portfolio v2 structure and commands (66 lines)
- Native review assessment per work-unit slice: cleanup slice `38b6b6d` was high risk (executable mode change on deleted `bun.lockb`) and was reviewed/approved; deletion slice `ddd4020` assess returned `reviewDue: false` (under_budget); implementation slices after `38b6b6d` assessed together returned `reviewDue: false` (risk medium, under_budget). The accumulated branch candidate exceeded the native lens context budget, which is why slices are reviewed instead.
- Dev server left running at http://127.0.0.1:4321/ for preview.

L8 (user, verbatim): "file:///home/cristian/Downloads/es.cristian-quintero.pdf file:///home/cristian/Downloads/en.cristian-quintero.pdf estos son mis cvs actuales, saca la data de ahi para hacer update del portfolio"

L9 (user decisions): Scosda dates: "Oct 2024 – Oct 2026 (CV inglés)" for both languages; phone number "No publicarlo en la página".
