# Launch checklist and to-do

Grant's to-do list for the site and the things around it, in order. Updated 16 Dec 2026. Everything here points at a
file you can edit on github.com (`CONTENT-EDITING.md`), or you can ask Claude to do it. The UK operations plan
(offline; see `knowledge/roadmap.md`) covers the business side: registration, insurance, payments and client paperwork.

The domain shows a "Coming soon" page until launch; the full site is at https://grantrogerswellness.com/preview/en/.

## 1. Needed before launch

### Content you supply
- [ ] **Say yes to the 15 Dec wording (website audit, `knowledge/website-audit-2026-12-13.md`):** new headline and subhead, "Is this you?", "How I work with you", plainer headings, Energy pillar, About teaser, three new FAQs and the three booking steps. All on the preview; reply "yes" or say what to change.
- [x] **FAQ "I've never done yoga, and I'm not flexible."** answered by Grant (15 Dec).
- [ ] **ResearchGate:** confirm https://www.researchgate.net/profile/Grant-Rogers is your profile (the "7 peer-reviewed papers" link on Home and About goes there).
- [x] **Photos:** use the current ones for launch (Grant, 15 Dec 2026). P03, P04, P06, P16 and P19 are AI images; P20 (science) is real. Real photos can replace them later; `CONTENT-EDITING.md` → Photos.
- [ ] **Voice:** approve the scripts in `content/en/practices.md`, then record and upload `pacer-en.mp3` and `bodyscan-en.mp3` (Spanish optional).
- [ ] **Client stories (wanted, Grant 7 Dec):** up to three, from clients who agree in writing. First names only: before, what we did, now (or one quote). Then `testimonials: true`. Grant has two people in mind and is thinking of a third (15 Dec; names kept out of this public repo until they agree). Each name links to their LinkedIn profile, so ask for the profile link and their OK to show it.

### Booking and contact
- [ ] **Calendly:** (once it's in, Claude adds a "booking made" event to the visitor stats, audit item 11) a free 30-minute video call event with your time zone and morning and evening slots (the FAQ promises these). Put the link in `bookingUrl` in `content/shared/site.json`, then book a test call from your phone.
- [x] **Contact form:** on the Book page; messages arrive in your inbox through Web3Forms (set up 7 Dec), and the privacy notice mentions it.

### Legal
- [x] **Trading as a sole trader (Grant, 15 Dec 2026)** under his own name. Register as self-employed with HMRC if not already.
- [ ] A postal address for the Privacy and Terms pages (a virtual office or PO box keeps the home address private).
- [ ] Check whether you need to pay the ICO data protection fee.
- [ ] Have Privacy and Terms (`content/en/legal.md`) reviewed: legal details, retention, payment and cancellation (including the 14-day cancellation right), liability and governing law. Then set `status: approved`.
- [ ] Anything new that collects data (Calendly, the form, email sign-ups) goes into the privacy notice before it goes live.

### Visitor stats (wanted, Grant 9 Dec)
- [x] Umami Cloud (free, EU region) is on since 9 Dec. Your dashboard: https://cloud.umami.is/analytics/eu/websites/025a0314-5153-43c8-89d9-b18d1ec755a3

### Final checks
- [x] HTTPS enforced (9 Dec).
- [x] Cross-browser check: GitHub tests the live site in Chrome, Firefox and Safari's engine (desktop, phone size and iPhone) after every publish (`.github/workflows/browsers.yml`; results and screenshots in the Actions tab). A quick look on your own iPhone before launch is still worthwhile.

## 2. Launch day
- [ ] Set `"comingSoon": false` in `content/shared/site.json`: the full site replaces the "Coming soon" page.
- [ ] Set `"indexing": true`: search engines can then index every page, and the sitemap is announced.
- [ ] Add grantrogerswellness.com to Google Search Console and submit `/sitemap-index.xml`.
- [ ] Share the link: the share images are ready for every page in both languages.

## 3. Next, around launch
- [ ] **Free practice download (wanted, Grant 7 Dec; requirement 5.9):** "claim your free guided Yoga Nidra" in exchange for an email address, to start a mailing list. Needs: the recording; a free email service (for example MailerLite) that sends it automatically and asks people to confirm; a postal address to show in the emails (email services require one); and a line in the privacy notice. Claude then builds the sign-up on the site behind the `freePractice` switch.
- [ ] **One look across your wellness profiles (Grant, 7 Dec):** WhatsApp Business, Facebook and LinkedIn. Use the same photo, colours, wording and offer as the site, with a link to grantrogerswellness.com. Claude can draft the profile texts from the approved site copy and make banner images in the site's style. Facebook, LinkedIn and Instagram are linked in the site's footer (Facebook added 9 Dec); all three confirmed by Grant (9 Dec).

- [x] **Google Maps listing (Grant, 9 Dec; done 11 Dec, linked in the footer and the structured data):** a free Google Business Profile (google.com/business), so you show up on Maps and in local searches. Google only lists businesses that meet clients in person, at an address or in an area you travel to; a purely online service isn't eligible. If you see clients in person (for example private sessions or classes in Ibiza), list it as a service-area business, which hides your home address. Google then verifies it (often by a video of the business, or a code). Add the website link and the same photo and wording as the site.

- [ ] **Try the site on 5–10 people like your clients** (audit item 33): after 5 seconds, can they say who it's for? Watch two of them book on their own phone.
- [ ] **Five more interviews** (audit item 34), transcripts kept out of the repo.
- [ ] **Tracking tags on your social links** (audit item 11), e.g. `?utm_source=instagram`, when the profiles are updated.

## 4. Not for now
- **Evidence notes page** (requirement 4.4): the reasons and sources behind the practices.
