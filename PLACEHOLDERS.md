# Placeholders

Everything on the site that is waiting for Grant. `npm run check` fails if a `[[PLACEHOLDER` in the site is missing from this list (requirement 15.6).

| What | Where | What Grant needs to supply |
|---|---|---|
| Voice in the breath pacer | Hero widget | Record the "Breath pacer" script in `content/en/practices.md` (1 minute) as `src/assets/audio/pacer-en.mp3` (Spanish: `pacer-es.mp3`) — after approving the script |
| Voice in the body scan | Body scan widget | Record the "Body scan" script in `content/en/practices.md` (about 2 minutes) as `src/assets/audio/bodyscan-en.mp3` (Spanish: `bodyscan-es.mp3`) |
| Voice scripts | `content/en/practices.md`, `content/es/practices.md` (`draft`) | Read and edit the scripts, then set `status: approved` |
| Client stories | `content/en/home.md` → Proof | Up to three stories (first name, before / what we did / now) with written permission; then switch on the `testimonials` flag |
| Photos | The six slots the site uses: P03, P04, P06, P16, P19, P20 (the pillars use drawn symbols); P20 is a real photo, the other five are AI placeholders (8 and 11 Dec 2026) (`CONTENT-EDITING.md` → Photos; briefs in `knowledge/photo-slots.md`) | Kept for launch (Grant, 15 Dec 2026); real photos later, same file names |
| Calendly booking link | Book page (no booking box until set; WhatsApp and the form meanwhile) | Your Calendly event link (e.g. `https://calendly.com/yourname/conversation`) in `bookingUrl` in `content/shared/site.json`; until then the Book page asks people to message you on WhatsApp |
| Wording awaiting Grant's yes | `content/en/home.md` and `pages.md` (15 Dec 2026 website audit changes; `pending_approval` in home.md) | A yes, or changes, after reading the preview |
| FAQ answer | "I've never done yoga, and I'm not flexible." (audit item 23) | Grant's own answer |
| Legal details | Privacy page (`content/en/legal.md`) | Postal address for the privacy notice (trading as a sole trader under his own name, Grant 15 Dec 2026); whether you are registered with the ICO |
| Retention | Privacy page | How long you keep client notes and booking details after coaching ends, and where they are stored |
| Payment and cancellation | Terms page | How and when clients pay, notice to cancel or move a session, refund policy, and the 14-day cancellation wording (Consumer Contracts Regulations 2013) |
| Liability | Terms page | Limit-of-liability wording from your adviser; professional indemnity insurance, if any |
| Governing law | Terms page | Confirm England and Wales (or Scotland) |
| Legal review | `content/en/legal.md` (`status: draft`) | Have Privacy and Terms reviewed; then set `status: approved` and the draft banner disappears |
