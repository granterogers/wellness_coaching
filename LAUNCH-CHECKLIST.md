# Launch checklist and to-do

Grant's to-do list for the site and the things around it, in order. Updated 7 Dec 2026. Everything here points at a
file you can edit on github.com (`CONTENT-EDITING.md`), or you can ask Claude to do it. The UK operations plan
(offline; see `knowledge/roadmap.md`) covers the business side: registration, insurance, payments and client paperwork.

The domain shows a "Coming soon" page until launch; the full site is at https://grantrogerswellness.com/preview/en/.

## 1. Needed before launch

### Content you supply
- [ ] **Photos (four):** the portrait (P03) first, then P04, P06 and P16. `CONTENT-EDITING.md` → Photos. Swap any AI mock-ups for real photos before launch; visitors will take them as real.
- [ ] **Voice:** approve the scripts in `content/en/practices.md`, then record and upload `pacer-en.mp3` and `bodyscan-en.mp3` (Spanish optional).
- [ ] **Client stories (wanted, Grant 7 Dec):** up to three, from clients who agree in writing. First names only: before, what we did, now (or one quote). Then `testimonials: true`.

### Booking and contact
- [ ] **Calendly:** a free 30-minute video call event with your time zone and morning and evening slots (the FAQ promises these). Put the link in `bookingUrl` in `content/shared/site.json`, then book a test call from your phone.
- [x] **Contact form:** on the Book page; messages arrive in your inbox through Web3Forms (set up 7 Dec), and the privacy notice mentions it.

### Legal
- [ ] **No legal entity yet (Grant, 7 Dec).** Decide how you'll trade (for example as a sole trader under your own name, or a company), as the Privacy and Terms pages need the trading name and address.
- [ ] Check whether you need to pay the ICO data protection fee.
- [ ] Have Privacy and Terms (`content/en/legal.md`) reviewed: legal details, retention, payment and cancellation (including the 14-day cancellation right), liability and governing law. Then set `status: approved`.
- [ ] Anything new that collects data (Calendly, the form, email sign-ups) goes into the privacy notice before it goes live.

### Visitor stats (wanted, Grant 9 Dec)
- [ ] Create a free account at umami.is (Umami Cloud), add the website `grantrogerswellness.com`, and send Claude its **Website ID**. Stats then appear in your Umami dashboard: map, pages, sources, devices, clicks, sections seen and time spent. No cookies, so no banner; the privacy notice already describes it.

### Final checks
- [ ] Tick **Enforce HTTPS** in GitHub → Settings → Pages once GitHub allows it.
- [ ] Check the preview on a real iPhone (Safari) and in Firefox: open each page, switch language and theme, press Listen, open an FAQ, book a test call. Note anything odd in `REQUIREMENTS-STATUS.md` (15.5).

## 2. Launch day
- [ ] Set `"comingSoon": false` in `content/shared/site.json`: the full site replaces the "Coming soon" page.
- [ ] Set `"indexing": true`: search engines can then index every page, and the sitemap is announced.
- [ ] Add grantrogerswellness.com to Google Search Console and submit `/sitemap-index.xml`.
- [ ] Share the link: the share images are ready for every page in both languages.

## 3. Next, around launch
- [ ] **Free practice download (wanted, Grant 7 Dec; requirement 5.9):** "claim your free guided Yoga Nidra" in exchange for an email address, to start a mailing list. Needs: the recording; a free email service (for example MailerLite) that sends it automatically and asks people to confirm; a postal address to show in the emails (email services require one); and a line in the privacy notice. Claude then builds the sign-up on the site behind the `freePractice` switch.
- [ ] **One look across your wellness profiles (Grant, 7 Dec):** WhatsApp Business, Facebook and LinkedIn. Use the same photo, colours, wording and offer as the site, with a link to grantrogerswellness.com. Claude can draft the profile texts from the approved site copy and make banner images in the site's style. Send Claude the Facebook page link so it can go in the footer, and confirm the Instagram link in `content/shared/site.json` (currently in the footer) is yours.

## 4. Not for now
- **Evidence notes page** (requirement 4.4): the reasons and sources behind the practices.
