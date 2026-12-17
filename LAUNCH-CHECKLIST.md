# Launch checklist and to-do

Grant's to-do list for the site and the things around it, in order. Updated 16 Dec 2026. Everything here points at a
file you can edit on github.com (`CONTENT-EDITING.md`), or you can ask Claude to do it. The UK operations plan
(offline; see `knowledge/roadmap.md`) covers the business side: registration, insurance, payments and client paperwork.

The domain shows a "Coming soon" page until launch; the full site is at https://grantrogerswellness.com/preview/en/.

## 1. Needed before launch

### Content you supply
- [ ] **Say yes to the 15 Dec wording (website audit, `knowledge/website-audit-2026-12-13.md`):** new headline and subhead, "Is this you?", "How I work with you", plainer headings, Energy pillar, About teaser, three new FAQs and the three booking steps. All on the preview; reply "yes" or say what to change. Is this you? lines rewritten in interviewees' own words (Grant, 17 Dec); the Spanish versions need a native speaker's check.
- [x] **FAQ "I've never done yoga, and I'm not flexible."** answered by Grant (15 Dec).
- [x] **ResearchGate:** https://www.researchgate.net/profile/Grant-Rogers confirmed as Grant's profile (16 Dec).
- [x] **Photos:** use the current ones for launch (Grant, 15 Dec 2026). P03, P04, P06, P16 and P19 are AI images; P20 (science) is real. Real photos can replace them later; `CONTENT-EDITING.md` → Photos.
- [ ] **Voice scripts:** read and approve the two scripts in `content/en/practices.md` (breath pacer, 1 minute; body scan, about 2 minutes). Once approved, the written transcript appears under each widget (requirement 10.2).
- [ ] **Voice recordings (English):** record `pacer-en.mp3` and `bodyscan-en.mp3` (quiet room, phone held still, MP3). Claude trims, levels and uploads them; the "Listen" link then plays your voice instead of "Recording to come" (10.4).
- [ ] **Voice recordings (Spanish, optional):** approve `content/es/practices.md`, then record `pacer-es.mp3` and `bodyscan-es.mp3`.
- [ ] **Client stories (wanted, Grant 7 Dec):** up to three, from clients who agree in writing. First names only: before, what we did, now (or one quote). Then `testimonials: true`. Two are lined up: Luis Raya Berral and Rogier Stolk, with their LinkedIn links already in `content/en/home.md` (17 Dec); a third to come. Their words and written OK are still needed. Each name links to their LinkedIn profile, so ask for the profile link and their OK to show it. Claude translates each story into Spanish for the ES page; the person should OK that too.

- [ ] **Spanish check by a native speaker:** the Spanish pages were machine-checked and approved on Grant's instruction, but a native read of Home, Programme, About and Book is still worthwhile.
- [ ] **Share images:** once the wording is approved, Claude regenerates the share images so links on WhatsApp, LinkedIn and Facebook show the final headline.

### Offer and business
- [ ] **Price:** decide the investment for 3 and 6 months (and any payment plan). The site doesn't show prices; the written plan after the call does.
- [ ] **Written-plan template:** a short email or PDF template for the plan sent after the free call (goals, programme length, sessions, price, how to start). Claude can draft it.
- [ ] **Taking payment:** a way to get paid (bank transfer, Stripe or PayPal payment link) and simple invoices with your name and address.
- [ ] **Client paperwork:** a short coaching agreement (what's included, cancellation and refunds, not medical advice) and a health and readiness questionnaire before the first session (injuries, conditions, medication, pregnancy). Claude can draft both for your adviser to check.
- [ ] **Insurance:** professional indemnity and public liability cover for coaching, breathwork and yoga teaching, including online clients abroad.
- [ ] **The bespoke app:** the site promises it ("A bespoke app to stay in touch between sessions"), so it must be ready for the first client, with a privacy line for any data it holds (practice check-offs, notes).
- [ ] **Business email (optional but useful):** an address on the domain (e.g. hello@grantrogerswellness.com) for Calendly, the mailing list and invoices. It need not appear on the site.

### Booking and contact
- [ ] **Calendly:** (once it's in, Claude adds a "booking made" event to the visitor stats, audit item 11) a free 30-minute video call event with your time zone and morning and evening slots (the FAQ promises these). Put the link in `bookingUrl` in `content/shared/site.json`, then book a test call from your phone.
- [ ] **Calendly details:** Calendly asks for a short privacy note and confirmation and reminder emails; Claude can write them in your voice, in English and Spanish.
- [ ] **Test the contact form and WhatsApp button** from your phone once more before launch, and check the message arrives.
- [x] **Contact form:** on the Book page; messages arrive in your inbox through Web3Forms (set up 7 Dec), and the privacy notice mentions it.

### Legal
- [x] **Trading as a sole trader (Grant, 15 Dec 2026)** under his own name. Register as self-employed with HMRC if not already.
- [ ] A postal address for the Privacy and Terms pages (a virtual office or PO box keeps the home address private).
- [ ] **ICO data protection fee:** Grant is paying it under his software business (16 Dec). As a sole trader, one registration covers both, with "Grant Rogers Wellness" added as a trading name. Send Claude the registration number for the privacy notice.
- [ ] Have Privacy and Terms (`content/en/legal.md`) reviewed: legal details, retention, payment and cancellation (including the 14-day cancellation right), liability and governing law. Then set `status: approved`.
- [ ] Anything new that collects data (Calendly, the form, email sign-ups, the app) goes into the privacy notice before it goes live.
- [ ] **Retention:** decide how long you keep client notes and booking details after coaching ends, and where they're stored (needed for the privacy notice).
- [ ] **Spanish Privacy and Terms:** the Spanish pages link to the English ones for now. Once the English is reviewed, Claude translates them (Spanish clients will expect them in Spanish).

### Visitor stats (wanted, Grant 9 Dec)
- [x] Umami Cloud (free, EU region) is on since 9 Dec. Your dashboard: https://cloud.umami.is/analytics/eu/websites/025a0314-5153-43c8-89d9-b18d1ec755a3

### Final checks
- [x] HTTPS enforced (9 Dec).
- [x] Cross-browser check: GitHub tests the live site in Chrome, Firefox and Safari's engine (desktop, phone size and iPhone) after every publish (`.github/workflows/browsers.yml`; results and screenshots in the Actions tab). A quick look on your own iPhone before launch is still worthwhile.
- [ ] **Your own read-through:** every page, in English and Spanish, on phone and laptop, light and dark mode. Note anything that feels off.
- [ ] **Human design review (roadmap step 7):** one hour with a working designer, logo included.
- [ ] **Header icon:** the new logo is in the footer and About; decide whether the small header icon and favicon should be redrawn to match it.

## 2. Launch day
- [ ] Set `"comingSoon": false` in `content/shared/site.json`: the full site replaces the "Coming soon" page.
- [ ] Set `"indexing": true`: search engines can then index every page, and the sitemap is announced.
- [ ] Add grantrogerswellness.com to Google Search Console and submit `/sitemap-index.xml`.
- [ ] Add the site to Bing Webmaster Tools too (it can import from Search Console).
- [ ] Add the website link to your Google Maps listing, plus the service area, opening hours and the same photo and wording as the site.
- [ ] Put the website link in your Instagram, Facebook, LinkedIn and WhatsApp Business profiles.
- [ ] Share the link: the share images are ready for every page in both languages.
- [ ] Check the visitor stats a day later to make sure visits are being counted.

## 3. Next, around launch
- [ ] **Free practice download (wanted, Grant 7 Dec; requirement 5.9):** "claim your free guided Yoga Nidra" in exchange for an email address, to start a mailing list. Needs: the recording; a free email service (for example MailerLite) that sends it automatically and asks people to confirm; a postal address to show in the emails (email services require one); and a line in the privacy notice. Claude then builds the sign-up on the site behind the `freePractice` switch.
- [ ] **One look across your wellness profiles (Grant, 7 Dec):** WhatsApp Business, Facebook and LinkedIn. Use the same photo, colours, wording and offer as the site, with a link to grantrogerswellness.com. Claude can draft the profile texts from the approved site copy and make banner images in the site's style. Facebook, LinkedIn and Instagram are linked in the site's footer (Facebook added 9 Dec); all three confirmed by Grant (9 Dec).

- [x] **Google Maps listing (Grant, 9 Dec; done 11 Dec, linked in the footer and the structured data):** a free Google Business Profile (google.com/business), so you show up on Maps and in local searches. Google only lists businesses that meet clients in person, at an address or in an area you travel to; a purely online service isn't eligible. If you see clients in person (for example private sessions or classes in Ibiza), list it as a service-area business, which hides your home address. Google then verifies it (often by a video of the business, or a code). Add the website link and the same photo and wording as the site.

- [ ] **Try the site on 5–10 people like your clients** (audit item 33): after 5 seconds, can they say who it's for? Watch two of them book on their own phone.
- [ ] **Five more interviews** (audit item 34), transcripts kept out of the repo.
- [ ] **Tracking tags on your social links** (audit item 11), e.g. `?utm_source=instagram`, when the profiles are updated.

- [ ] **Real photos** to replace the five AI images (P03, P04, P06, P16, P19), same file names; briefs in `knowledge/photo-slots.md`.
- [ ] **Ask happy clients for a Google review** on the Maps listing.

## 4. Not for now
- **Evidence notes page** (requirement 4.4): the reasons and sources behind the practices.
- **Short talking intro video** (roadmap, future ideas).
- **Kundalini Yoga for Men** as a separate offer (roadmap, future ideas).
