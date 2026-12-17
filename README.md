# Grant Rogers Wellness — website

The website for Grant Rogers' private one-to-one wellness coaching, online, in English and Spanish, plus the
knowledge base its words come from.

- **Address:** https://grantrogerswellness.com (shows a "Coming soon" page until launch)
- **Full site while it's private:** https://grantrogerswellness.com/preview/en/ (Spanish: `/preview/es/`), not indexed by search engines
- **Status:** built and on the preview; waiting on the items in `LAUNCH-CHECKLIST.md` before launch

## How it works, in plain terms

- **Nothing to install.** You edit text on github.com, or ask Claude Code on the web to do it. When a change reaches
  the `main` branch, GitHub checks it, builds the site and publishes it in about 3 minutes. If a check fails, the
  previous version stays live.
- **The words** live in `content/`, one folder per language. `content/en/home.md` is the home page,
  `content/en/pages.md` the other pages (Programme, About, Book, page not found), `content/en/legal.md` Privacy and
  Terms, `content/en/practices.md` the voice scripts. The site uses them word for word.
- **Settings** live in `content/shared/site.json`: WhatsApp number, booking link, social profiles, contact form,
  visitor stats, and the switches (`comingSoon`, `indexing`, `testimonials`, `contactForm` and others).
- **Photos** go in `src/assets/photos/` under the names in `knowledge/photo-slots.md`. Until a photo exists, the site
  shows a labelled placeholder.
- **Logo** files are in `assets/brand/` (see its README); full-size PNGs for social profiles are there too.
- **Decisions and rules** live in `knowledge/` (start with `knowledge/brief.md`) and `CLAUDE.md`.

## Which file to read

| You want to… | Read |
|---|---|
| Change words, pillars, photos or switches | `CONTENT-EDITING.md` |
| The to-do list, short and numbered | `TODO.md` |
| See what's left before launch, and launch day | `LAUNCH-CHECKLIST.md` |
| See what's still waiting for Grant on the site | `PLACEHOLDERS.md` |
| See every requirement and whether it's done | `knowledge/requirements.md`, `REQUIREMENTS-STATUS.md` |
| Understand publishing, the domain and DNS | `DEPLOY.md` |
| Know the offer, voice and boundaries | `knowledge/offer.md`, `knowledge/voice-and-messaging.md`, `knowledge/scope-and-boundaries.md` |
| See the design rules | `knowledge/design-system.md`, `design/CHOSEN.md` |
| See the 13 Dec 2026 website audit and what was done with it | `knowledge/website-audit-2026-12-13.md` |

## Services the site uses

| What | Service | Notes |
|---|---|---|
| Hosting | GitHub Pages | Free; published by `.github/workflows/pages.yml` |
| Domain | GoDaddy | grantrogerswellness.com; DNS details in `DEPLOY.md`; keep it renewing |
| Contact form | Web3Forms | Messages go to Grant's inbox (check spam the first time) |
| Visitor stats | Umami Cloud (EU) | No cookies, so no cookie banner; dashboard in Grant's Umami account |
| Booking | Calendly | Waiting for the link; WhatsApp and the form meanwhile |
| Google Maps | Google Business Profile | Linked in the footer and the structured data |

## Checks

- `npm run check`: type checks, content rules (approved copy, valid settings), every internal link, and every
  placeholder listed in `PLACEHOLDERS.md`. Runs before every publish.
- After every publish, `.github/workflows/browsers.yml` opens the live site in Chrome, Firefox and Safari, on desktop
  and phone sizes, and reports anything broken in the run summary (screenshots are attached to the run).

## The technical bits (for whoever maintains it)

Astro (static site) · Tailwind CSS v4 · GSAP and Lenis for motion (`src/scripts/motion.ts`) · the breathing and body
scan widgets (`src/scripts/pacer.ts`, `src/scripts/bodyscan.ts`) · share images drawn at build with satori ·
self-hosted fonts (Newsreader, Hanken Grotesk, IBM Plex Mono) · GitHub Actions → GitHub Pages.

Commands: `npm ci` · `npm run dev` · `npm run build` · `npm run check` · `npm run shots -- <name> "en/,en/about/"`
(screenshots at 390px and 1440px into `review/`) · `node scripts/browsers.mjs` (cross-browser check against the live site).

## Private material

This repository is public. Workbooks, research interviews, client details and strategy notes are kept in a separate
private repository (`wellness_coaching_private`), and never here.
