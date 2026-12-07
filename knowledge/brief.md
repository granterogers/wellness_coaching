# Project brief — read this first

Last updated: 4 November 2026. This file is the single source of truth. Any AI assistant should read it before doing anything else, then the other files in `knowledge/`.

## What this is

A credibility and portfolio website for Grant Rogers' personalised 1:1 wellness coaching. A place to send people, not a sales funnel.

## Decisions made

| Topic | Decision |
|---|---|
| Brand name | "Grant Rogers" for now (final brand name undecided) |
| Purpose | Credibility / portfolio site to send people to |
| Audience | Men and women equally |
| Positioning | Lead with the offer, not Grant: evidence-based wellness practices, customised to each person, no woo. Grant's science background ("scientist turned practitioner") is the backbone of About, further down (Grant, 6 November 2026; replaces the earlier hero decision) |
| Offer | One flagship 1:1 programme, 3–6 months, fully online |
| Pillars | Flexible draft — see `pillars-draft.md`; must be easy to change later |
| Sexual wellbeing | Covered inside one pillar, never the headline |
| Pricing | Not shown; "Book a conversation" |
| Languages | English + Spanish, switchable; Spanish reviewed by a native speaker |
| Design | See `design-system.md`. Round 1 prototypes were too clinical, monochrome and noisy (Grant, 6 Nov 2026); round 2 is warmer, quieter, with side-by-side pillars and a simple timeline. Final direction chosen from the round 2 prototypes |
| Logo | Grant's atom + meditator + snake logo, vectorised in `assets/brand/`; interim usage rules in `design-system.md`; to be refined (see `roadmap.md`) |
| Build order | Copy approved → prototype chosen → build (gates in `CLAUDE.md`) |
| Sharing the preview | Only after the minimum viable photo set is in |
| Signature interaction | Breath pacer (see `design-system.md`) |
| Voice | A short audio clip of Grant's voice is a planned feature |
| Hosting (now) | GitHub Pages on Grant's domain `grantrogerswellness.com` (bought at GoDaddy, Dec 2026). No email or payments until Grant is satisfied with the site |
| Hosting (launch) | Cloudflare Pages + own domain |
| Tax / legal | Grant is UK tax resident. UK rules only (UK GDPR, UK consumer law). No Spanish legal pages |
| Contact on the site | WhatsApp and Calendly booking only; no email address shown (Grant, 10 Nov 2026) |
| WhatsApp | +34 603 834 206 (click-to-chat button on the site, req 11.3) |
| Build environment | Claude Code on the web + GitHub Actions; nothing installed locally |
| Photos | Descriptive placeholders until real photos arrive — slot briefs in `photo-slots.md` |
| Account sign-ups | Done later by a browser agent (Claude in Chrome / Cowork) where possible; Grant handles logins, codes and payment details |

## Still needed from Grant


- Photos (slot briefs in `photo-slots.md`)
- Client quotes, with permission
- Voice clip recording (20–30 seconds)
- More interviews (5 done; see `client-language.md`)

## Files

- `../CLAUDE.md` — hard rules and gates for any AI working in the repo
- `copywriting-brief.md` — how copy is written and approved before building
- `client-language.md` — anonymised phrases from interviews, for wording only (does not shape the offer or positioning)
- `offer.md` — the offer, programme phases, differentiators
- `pillars-draft.md` — current draft pillars (editable)
- `voice-and-messaging.md` — tone, key messages, words to use and avoid
- `scope-and-boundaries.md` — coaching scope and referral rules
- `requirements.md` — numbered specification of every feature (the build contract)
- `credentials.md` — degrees, trainings, experience; only confirmed items may appear on the site
- `photo-slots.md` — every photo slot with its brief (subject, framing, setting, mood)
- `design-system.md` — research-backed design direction, palettes, type, motion, photography
- `master-prompt.md` — the short prompt for Claude Code; phases mapped to requirement IDs
- `roadmap.md` — status, next steps, future ideas
