# Requirements status

Every ID in `knowledge/requirements.md` (122). Status: `todo` / `done` / `partial` / `blocked` / `later`. Updated at the end of every phase (1.6).

Last updated: 2026-12-17 (logo and "Grant Rogers Wellness" in the header, "Try" line removed from the pillars, "1-to-1"; Is this you? lines rewritten in interviewees' own words, 17 Dec).

| ID | P | Phase | Status | Evidence / notes |
|---|---|---|---|---|
| 1.1 | M | all | done | Read CLAUDE.md, brief.md, requirements.md and all of knowledge/ (Phase 0) |
| 1.2 | M | all | done | Fixes applied and decisions D1–D5 answered (below) |
| 1.3 | M | all | done | Round 3 approved by Grant (6 Nov 2026): headline "Science-based wellness, built around your life."; `home.md` and `pages.md` `status: approved` |
| 1.4 | M | all | done | `design/CHOSEN.md` names `prototype-d.html` (Grant, 6 Nov 2026) |
| 1.5 | M | all | done | No invented facts: credentials/stories only from knowledge/ or content/; gaps are listed placeholders (check-placeholders.mjs in every build) |
| 1.6 | M | all | done | This file |
| 1.7 | M | all | done | review/phase-1 … phase-6 (screenshots at 390/1440, light and dark; NOTES.md with ten generic risks each) |
| 1.8 | M | all | done | Commits per phase with plain-English summaries |
| 1.9 | M | all | done | No dependencies beyond 2.x/D4; fontTools used once outside the repo to make the share-image font cuts |
| 1.10 | M | all | done | No transcripts, interviewee names or identifying details in the repo |
| 1.11 | M | all | done | All site words come from content/; example wording elsewhere unused |
| 2.1 | M | 1 | done | Astro 7.4.7, `output: 'static'` — `astro.config.mjs` |
| 2.2 | M | 1 | done | Tailwind v4 via `@tailwindcss/vite`; tokens as custom properties in `src/styles/tokens.css` |
| 2.3 | M | 1 | done | gsap (ScrollTrigger, SplitText) and lenis from npm, in motion.ts |
| 2.4 | M | 1 | done | astro:assets Picture (avif/webp, 480–1600 w) in Photo.astro |
| 2.5 | M | 1 | done | @astrojs/sitemap with en-GB/es-ES — `astro.config.mjs` |
| 2.6 | M | 1 | done | latin + latin-ext only — `src/styles/fonts.css` (from @fontsource) |
| 2.7 | S | 5 | done | src/pages/og/[lang]/[page].png.ts: satori + resvg, static TTF cuts in src/assets/og-fonts |
| 2.8 | M | 1 | done | Playwright `scripts/shots.mjs`; lighthouse + @astrojs/check dev deps |
| 2.9 | M | 1 | done | `.github/workflows/pages.yml`; `site`/`base` set; prototypes kept at /design/ (`scripts/copy-prototypes.mjs`) |
| 2.10 | M | 1 | done | `DEPLOY.md` |
| 2.11 | M | 1 | done | `npm run build`, `npm run check`, `npm run shots` — `package.json`, `scripts/` |
| 2.12 | M | 1 | done | No backend, cookies or tracking; theme choice in localStorage only |
| 2.13 | M | 6 | done | DNS at GoDaddy (4 A records + www CNAME); Pages custom domain set; `site` = domain, `base` = `/`; checked live (DEPLOY.md) |
| 2.14 | M | 6 | done | `comingSoon` flag; `src/pages/index.astro` (bare Base); `scripts/coming-soon.mjs` moves the full build to /preview/ and serves the holding page at / and as 404; `review/phase-soon/` |
| 2.15 | S | 6 | done | `src/scripts/stats.ts` + Umami script in `Base.astro` (Umami Cloud, EU region, free plan; on 9 Dec); tested with a stand-in (clicks with section, seen, time per section, coming-soon page) and live |
| 3.1 | M | 3 | done | Copy read word for word from `content/<lang>/home.md` — `src/lib/copy.ts` |
| 3.2 | M | 1 | done | `src/content.config.ts` (schemas fail the build; en copy must be approved) |
| 3.3 | M | 3 | done | Pillars only from content (now four); grid uses n columns ≤6 or rows of 4; photo slots follow pillar IDs (`photos.json`) |
| 3.4 | M | 1 | done | `content/shared/site.json` |
| 3.5 | M | 1 | done | Flags in `site.json` (voiceClip on per Grant) |
| 3.6 | M | 3 | done | content/es/home.md, pages.md — Spain Spanish, tú; checked with LanguageTool (54 flags, all false positives: English section keys, proper nouns) and a full read; 'practicante' (reads as 'nurse' in Spain) changed to 'De la ciencia a la práctica'; approved 11 Nov on Grant's instruction |
| 3.7 | M | 1 | done | `src/i18n/en.json`, `es.json` |
| 3.8 | M | 6 | done | CONTENT-EDITING.md: text, pillars, photos (upload steps), voice, stories, switches, undo |
| 4.1 | M | 5 | done | `src/pages/[lang]/index.astro` |
| 4.2 | S | 5 | done | src/pages/[lang]/programme.astro from pages.md: who, four phases, week to week, included, covers/doesn't; linked from home and footer |
| 4.3 | S | 5 | done | `src/pages/[lang]/about.astro`: story, lab notebook, where I've taught, full logo |
| 4.4 | L | 5 | later | Not active in the preview |
| 4.5 | M | 5 | done | `src/pages/[lang]/book.astro` with honest fallback |
| 4.6 | M | 5 | done | en/privacy/, en/terms/ from content/en/legal.md (status: draft → visible 'Draft, not legal advice' banner); written from how the site really works; legal gaps are placeholders |
| 4.7 | M | 5 | done | src/pages/404.astro: EN then ES copy from pages.md, working breath pacer, noindex, no canonical |
| 4.8 | M | 2 | done | Root redirect to /en/; Spanish banner removed per Grant — `src/pages/index.astro` |
| 5.1 | M | 3 | done | Hero about the visitor (15 Dec, wording on the preview for Grant's yes); pacer; large photo removed per Grant — review/phase-3 |
| 5.2 | M | 3 | done | Brought back 15 Dec: `#recognition` in `index.astro`, `## Recognition` in home.md EN/ES (wording on the preview for Grant's yes) |
| 5.3 | M | 3 | done | Removed at Grant's request (6 Nov 2026) |
| 5.4 | M | 3 | done | Heading 'Four places we might start' (15 Dec; was 'Your four pillars of wellness', 11 Nov); columns: solid slab + one fine step top and bottom; centred text; rows aligned (measured); drawn symbols instead of photos, same size (Grant, 4 Dec; 8.5) |
| 5.5 | M | 3 | done | Left-to-right timeline, vertical stepper on mobile, inclusions, price line |
| 5.6 | M | 3 | done | About teaser: portrait beside a short bio and four facts (both MSc titles; papers link to ResearchGate); the body scan moved to "How I work with you" (15 Dec) |
| 5.7 | S | 5 | done | Voice folded into the pacer and body scan (10.4) |
| 5.8 | S | 5 | done | Stories from home.md ### items (Before / What we did / Now, or Quote); hidden while testimonials is off or none exist; tested with 1 and 2 at 390/1440 |
| 5.9 | S | 5 | later | Wanted around launch (Grant, 7 Dec): needs the recording, an email service and a privacy notice line (LAUNCH-CHECKLIST.md §3) |
| 5.10 | M | 3 | done | Native `<details>` accordion + FAQPage JSON-LD |
| 5.11 | M | 3 | done | Night section with P16, orbit, booking + email + WhatsApp |
| 5.12 | M | 2 | done | Footer.astro: disclaimer, nav, EN/ES, Privacy and Terms (Spanish footer marks them 'en inglés') |
| 5.13 | M | 3 | done | `[data-mobile-cta]`, tested: hidden over hero and final CTA |
| 5.14 | M | 2 | done | `src/components/Header.astro`; condenses on scroll; CTA from 768px; Menu button below 1024px (`[data-menu]` in `site.ts`); nav and booking links go to the pages (15 Dec) |
| 5.15 | M | 3 | done | `#how` in `index.astro` with the body scan; `## How I work` in home.md EN/ES (15 Dec, revised with Grant's notes; wording on the preview for his yes) |
| 5.16 | M | 3 | done | `Steps.astro`; Final CTA list in home.md; `## What happens next` in pages.md (Book); placeholder box removed (15 Dec) |
| 5.17 | S | 5 | done | `LinkedIn.astro`; home About teaser and About page link to Grant's LinkedIn; story names (Luis Raya Berral, Rogier Stolk in home.md) show the logo once their words are in and `testimonials` is on — review/phase-17dec |
| 6.1 | M | 2 | done | Matches prototype D — review/phase-3 |
| 6.2 | S | 2 | done | Prototypes A–D published at /design/ (`scripts/copy-prototypes.mjs`) |
| 6.3 | M | 2 | done | Fluid scale: display 44–88px, H2 36–60px, body 17–19px — `src/styles/base.css`, `components.css` |
| 6.4 | M | 2 | done | `.grid` 12/4 columns, 8px spacing tokens — `components.css` |
| 6.5 | M | 2 | done | Hairline rules throughout, no shadows — `components.css` |
| 6.6 | M | 2, 4 | done | Orbit in pacer, body scan and one line in the night section, which swings into place |
| 6.7 | M | 6 | done | Anti-default review in review/phase-4, -5, -6 NOTES.md |
| 6.8 | M | 6 | done | Searched src/content/dist: no forbidden fonts, phrases, glassmorphism or custom cursors; the only gradients are the underline draw and the warm photo placeholder |
| 6.9 | M | 2 | done | Light (A) / dark (C) tokens, device default, header toggle, localStorage, applied before paint — `tokens.css`, `Base.astro`, `src/scripts/site.ts`; review/phase-2 |
| 7.1 | M | 2 | done | Logo mark (40px, 34px on phones) + "Grant Rogers Wellness" wordmark (17 Dec); favicon from the logo (7.2) — `Header.astro`, `brand.ts`, `index.astro` (coming soon) |
| 7.2 | M | 2 | done | Favicons, Apple touch icon and app icons from the logo (17 Dec) — `scripts/favicons.mjs`, `public/brand/`, `Base.astro` |
| 7.3 | M | 2 | done | Full logo in the header (small, 17 Dec), footer and About page, 96px — `Footer.astro`, `Header.astro` |
| 7.4 | M | 2 | done | `src/lib/brand.ts` is the only place logo files are referenced |
| 8.1 | M | 3 | done | `content/shared/photos.json` (P01–P18), `src/components/Photo.astro` picks up `src/assets/photos/<file>.*` |
| 8.2 | M | 3 | done | Warm tonal placeholders with one short line, correct ratio — `Photo.astro` |
| 8.3 | M | 3 | done | Alt text en/es in `photos.json` |
| 8.4 | M | 3 | done | `HeroPhoto.astro` kept for any wide photo added back; hero photo removed per Grant |
| 8.5 | M | 6 | done | `PillarSymbol.astro`; `**Symbol:**` in both home.md files; checked light/dark, 390/1440 (`review/phase-6/pillar-symbols-*.png`) |
| 8.6 | S | 6 | done | `about.astro` `.about-active`, slot P19 in `photos.json`; AI placeholder from Grant |
| 8.7 | S | 6 | done | `about.astro` `.about-science`, slot P20 in `photos.json`; real photo from Grant |
| 9.1 | M | 4 | done | Pacer 4 s / 6 s, ambient loop with Pause / Resume (15 Dec, WCAG 2.2.2), Listen/Stop, labelled 'Breathing for relaxation' (24 Nov) |
| 9.2 | M | 4 | done | Listen (or tap) starts the guided minute and becomes Stop; count, completion message, keyboard, aria-live — tested EN/ES |
| 9.3 | S | 4 | done | Removed: "Try" line taken out of the pillars (Grant, 17 Dec 2026) |
| 9.4 | M | 4 | done | Reduced motion: opacity only, no scaling — tested |
| 9.5 | M | 4 | done | src/scripts/motion.ts: SplitText masked line rise, once per load |
| 9.6 | M | 4 | done | Entrances by purpose — review/phase-4/NOTES.md |
| 9.7 | S | 4 | done | Curtain reveal on photos (transform only); no parallax |
| 9.8 | M | 4 | done | Nothing pinned, scroll-linked or snapped on the page |
| 9.9 | M | 4 | done | Lenis only on (pointer: fine) and ≥1024px; anchors handled |
| 9.10 | M | 4 | done | One utility (motion.ts); reduced motion = nothing runs; head fallback removes hidden states if the script fails |
| 9.11 | M | 4 | done | transform/opacity only; CLS 0.0000 measured (fonts preloaded) |
| 9.12 | S | 4 | done | Button fill slide, underline draw; no custom cursor |
| 9.13 | S | 4 | done | Under the portrait in About; drawn and timed like the pacer (24 Nov): same 4/6 breath, one part per breath glowing in and fading out, dot once per breath, accent outline, warm wash; guided parts cross-fade; labelled 'Yoga Nidra for rest and recovery' |
| 10.1 | S | 5 | done | Listen/Stop link is the player (Grant, 11 Nov); progress + time shown in each widget; never autoplays |
| 10.2 | S | 5 | partial | Transcript (EN/ES) appears under each widget once Grant approves content/en/practices.md — waiting for Grant |
| 10.3 | S | 5 | done | `src/lib/audio.ts` picks up `src/assets/audio/{pacer,bodyscan}-{en,es}.mp3` |
| 10.4 | S | 5 | partial | Listen link plays the recording, animation follows its clock; 'Recording to come' until the mp3s exist; waiting for Grant's approval of content/en/practices.md and the recordings |
| 11.1 | M | 3 | done | No email on the site (Grant); contact = WhatsApp + Calendly; email support kept but off (`site.json` email empty) |
| 11.2 | M | 3 | done | All CTAs → /book/; marked Calendly placeholder + email/WhatsApp fallback while `bookingUrl` is empty; Calendly loads only after a click — `src/pages/[lang]/book.astro` |
| 11.3 | M | 3 | done | wa.me link with localised message; hidden if number empty |
| 11.4 | S | 5 | done | ContactForm.astro on the Book page via Web3Forms (`formEndpoint`, `formAccessKey`); optional subject; honeypot; EN/ES states; success only when the service confirms; privacy notice updated |
| 11.5 | M | 5 | done | Measured: no third-party requests and 0 cookies on all 11 pages; Calendly loads only on click |
| 12.1 | M | 1 | done | `/en/` and `/es/` routes — `src/pages/[lang]/` |
| 12.2 | M | 2 | done | Flags; switching keeps the same section and relative position (tested: 0.28→0.28, 0.58→0.58) — `src/scripts/site.ts` |
| 12.3 | M | 2 | done | `lang` en-GB / es-ES per page — `Base.astro` |
| 12.4 | S | 3 | done | "Traducción en revisión" note on draft Spanish pages — `Base.astro` |
| 12.5 | M | 3 | done | No overflow at 360–1440px in Spanish — review/phase-3/REVIEW.md |
| 13.1 | M | 5 | done | Every page has its own title + description per language (pages.md, legal.md) |
| 13.2 | M | 5 | done | Canonical + hreflang en/es/x-default on every page; legal = en + x-default; 404 none |
| 13.3 | S | 5 | done | og:/twitter tags on every page; share image per page and language |
| 13.4 | M | 5 | done | @astrojs/sitemap (en/es pages only, root redirect excluded); robots.txt follows the indexing flag |
| 13.5 | S | 5 | done | Person + ProfessionalService (online, worldwide, en/es) on the home pages; FAQPage on home |
| 13.6 | M | 5 | done | Measured: one h1, one main, header, footer and navs on every page |
| 13.7 | M | 5 | done | Checked: no sexual wellbeing in titles, descriptions or share images (share images use headings only) |
| 13.8 | M | 1 | done | noindex meta while `indexing` false (`src/layouts/Base.astro`); `src/pages/robots.txt.ts` |
| 13.9 | S | 5 | done | `site.json` `social.googleMaps`; `Footer.astro`; `Base.astro` ProfessionalService `hasMap`/`sameAs` |
| 14.1 | M | 6 | done | Contrast computed for every text pair, light and dark: all AA (review/phase-6/NOTES.md); Lighthouse a11y 100 |
| 14.2 | M | 6 | done | Skip link, visible focus on every stop, full Tab order measured; Enter on FAQ and pacer; fixed hidden-until-revealed content |
| 14.3 | M | 6 | done | All controls ≥44px at 390px on 11 pages (flags and skip link fixed) |
| 14.4 | M | 4 | done | Reduced motion: content visible immediately, pacer opacity only — tested |
| 14.5 | M | 6 | done | Measured: every control named; decorative SVGs aria-hidden |
| 15.1 | M | 6 | done | Lighthouse mobile 100/100/100/100 on home EN/ES, About, Programme, Book, Privacy (indexing on, local build); 15 Dec: home EN performance 97/100/100 over three runs (median 100) locally, and 95/98/97 on the live site (median 97), after the widgets stopped writing text every frame and the body scan waits until it's on screen |
| 15.2 | M | 6 | done | LCP 0.9–1.2 s, CLS 0 (mobile emulation) |
| 15.3 | M | 6 | done | Home JS ≈ 55 KB gzipped |
| 15.4 | M | 6 | done | No horizontal scroll at 360/390/768/1024/1440/1920 on all 11 pages |
| 15.5 | S | 6 | done | `scripts/browsers.mjs` + `.github/workflows/browsers.yml`: live site in Chromium, Firefox and WebKit (desktop, 390px, iPhone 13) after every publish: loads, no script errors, no sideways scroll, widgets, Listen, theme, FAQ, language switch, form validation; screenshots as an artifact |
| 15.6 | M | 6 | done | npm run check passes (types, content schemas, links, placeholders); CI runs it before every publish |
| 16.1 | M | 1 | done | `README.md` |
| 16.2 | M | 6 | done | DEPLOY.md (preview, checks, Cloudflare + domain move) |
| 16.3 | M | 6 | done | CONTENT-EDITING.md |
| 16.4 | M | 6 | done | PLACEHOLDERS.md current: voice, scripts, stories, photos, Calendly, legal details |
| 16.5 | M | 6 | done | This file: every M done; S items done or explained (10.2, 10.4 wait for Grant's recordings; 15.5 needs Grant's real-device check) |
| 16.6 | S | 6 | done | LAUNCH-CHECKLIST.md: content, booking, form, legal review, domain, analytics, indexing — points to the UK operations plan |

Totals: done 128, later 2, partial 2

## Phase 0 log — fixes applied

| # | Problem found | Fix | File |
|---|---|---|---|
| F1 | Master prompt said "stop after every phase"; Grant now wants one build stop, after Phase 3 | Stop points rewritten (Phase 0, copy, prototype choice, after Phase 3) | `master-prompt.md`, `CLAUDE.md` |
| F2 | Noindex (13.8) was scheduled for Phase 5, but the site deploys from Phase 1 | 13.8 moved to Phase 1; prototypes also noindex | `master-prompt.md`, `requirements.md` 13.8 |
| F3 | Master prompt asked for status "todo", which 1.6 didn't allow | `todo` added to 1.6 | `requirements.md` 1.6 |
| F4 | Phase 0 said "propose and wait"; Grant asked for confident fixes to be applied | 1.2 and the master prompt updated | `requirements.md`, `master-prompt.md` |
| F5 | CLAUDE.md banned writing copy during the build, but 3.6 asks for a Spanish draft | Translating approved copy explicitly allowed | `CLAUDE.md` |
| F6 | Palettes B and C had only 4–5 colours, so their prototypes would be improvised; A's Phosphor fails on light (1.1:1), C's Sand on Mist (1.5:1) and Slate Sea on Deep Water (2.2:1) | Full token sets derived for B and C; contrast table with "never" pairs; Rule-strong colours for 3:1 control outlines | `design-system.md` |
| F7 | Recognition (3) and Approach (3) invite the forbidden "three cards" pattern | 5.2/5.3 forbid equal cards and require different layouts; generic-risk table added | `requirements.md`, `design-system.md` |
| F8 | Endless ambient pacer breaks WCAG 2.2.2 (moving content needs a pause) | Pause control added to 9.1 | `requirements.md` 9.1 |
| F9 | Desktop pinning could become scroll-jacking (forbidden) | 9.8: native scroll speed and distance never altered | `requirements.md` 9.8 |
| F10 | 4.8 asked a static redirect to show a suggestion (impossible on a redirect page) | Suggestion moved to English pages, session-only dismissal, no cookies | `requirements.md` 4.8 |
| F11 | Header CTA and sticky mobile CTA would both show on mobile | Header CTA from 768px up; sticky bar below | `requirements.md` 5.13, 5.14 |
| F12 | "About" for the full logo was ambiguous (page or home teaser) | About page only | `requirements.md` 7.3 |
| F13 | Photo slots fixed `.jpg`; phones produce PNG/HEIC | jpg/jpeg/png/webp accepted; HEIC export explained | `requirements.md` 8.1 |
| F14 | Parallax 6–10% (design) vs ≤8% (9.7); voice clip "in Restore" vs 5.7 on home; 25-shot list vs 18 slots | All aligned to requirements / `photo-slots.md` | `design-system.md` |
| F15 | Prototypes had no publishing rule; Astro deploy would have wiped them | Self-contained, noindex, kept at `/design/` after the build | `design/README.md`, `requirements.md` 2.9 |
| F16 | Link/placeholder checks would need new dependencies | Small in-repo scripts | `requirements.md` 2.11 |
| F17 | Usable fact "15+ years in scientific research" overstated the CV line (research **and** GIS and training) | Source wording restored | `credentials.md` |
| F18 | Past clients' first names in a public file (1.10) | Names removed (still in git history) | `roadmap.md` |
| F19 | Voice file's "words that resonate" (nervous-system regulation, evidence-informed…) clash with words clients never use | Plain word in headlines/buttons; term once in body, explained. Pillars need an example practice for 5.4 | `copywriting-brief.md` |
| F20 | README still described `index.html`; images README pointed to a different photo folder | Both updated | `README.md`, `assets/images/README.md` |

## Phase 0 decisions — all approved by Grant, 4 November 2026 (recorded in `requirements.md`, `copywriting-brief.md`, `credentials.md`)

- **D1 Copy beyond the home page.** The copy gate covers only `home.md`, but Programme (4.2), About (4.3), Book (4.5), 404 (4.7) and meta descriptions (13.1) need words, and the build may not write marketing copy. Recommended: draft `content/en/pages.md` in the copy step, reviewed in the same two rounds; I write functional microcopy (buttons, form messages, alt text from photo briefs) during the build and list it in `PLACEHOLDERS.md` for review.
- **D2 Spanish variety.** "Neutral-Castilian" (3.6) is ambiguous. Recommended: Spain Spanish with "tú".
- **D3 Publishing.** Needs Settings → Pages → Source: GitHub Actions (Grant's click). Pages deploys only from `main` by default; recommended: let Claude merge the working branch into `main` at each stop point. Alternative: allow the working branch under Settings → Environments → github-pages.
- **D4 Dependencies (1.9)** implied by M requirements but not listed in 2.x: `@tailwindcss/vite` (Tailwind v4 in Astro), `@astrojs/check` + `typescript` (the "types" check), `lighthouse` (dev only, for 15.1); and for 2.7, `satori` + `@resvg/resvg-js`. Recommended: approve all.
- **D5 Credential wording.** The CV says "40+ software workshops for 100+ international clients"; the usable facts say "100+ professionals". People or organisations? Until confirmed, copy says "40+ technical workshops for international clients".

## Later decisions

- **D-11 Nov — Widgets loop with no pause** (replaced 15 Dec 2026: both widgets now have Pause / Resume, WCAG 2.2.2). Grant, 11 Nov 2026: the breath pacer and the body scan loop indefinitely; the only control is Listen/Stop. This knowingly departs from WCAG 2.2.2 (pause, stop, hide for motion longer than 5 s). Mitigations kept: animation stops while off screen; under reduced motion the pacer only fades and the scan shows no moving dot or scaling.
