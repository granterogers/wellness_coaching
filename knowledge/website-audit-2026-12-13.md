# Website to-do list

These changes come from the website audit of 13 December 2026. Work through them in order.

Rules that still apply (see `CLAUDE.md`):
- New or changed wording goes into `content/en/*.md` as `status: draft`, and Grant approves it before it goes on the site. The suggested wording below is a starting point, not final copy.
- A new feature needs a line in `knowledge/requirements.md` before it is built.
- After each change: run `npm run check`, take screenshots at 390px and 1440px, update `REQUIREMENTS-STATUS.md`, commit, and send Grant the preview link.

---

## A. Must be done before launch

1. **Replace the AI-generated photos of Grant with real ones.**
   - Four photos are AI-made: the portrait (P03), the black-and-white profile (P04), the video call (P06) and the squat (P19).
   - They don't look like the real research-boat photo (P20) shown next to them on the About page.
   - Grant supplies real photos under the same file names in `src/assets/photos/`.
   - Until then, show the descriptive placeholders instead of the AI faces.
   - The water texture (P16) can stay, since it shows no people.

2. **Make booking work.**
   - Grant creates a free 30-minute Calendly call with morning and evening times. The link goes in `bookingUrl` in `content/shared/site.json`.
   - Until then, hide the "Booking calendar to come / Calendly will sit here once the link is set up" box on the Book page (`src/pages/[lang]/book.astro`). Keep only the WhatsApp option and the contact form.
   - Test a booking from a phone once the link is in.

3. **Add at least one real client story.**
   - Grant asks three past clients, with written permission, for first name only, plus before / what we did / now.
   - Put the stories in `content/en/home.md` under Proof, then turn on the `testimonials` setting.

4. **Sort out the legal basics.**
   - Decide on the trading name and whether the ICO fee applies.
   - Get Privacy and Terms (`content/en/legal.md`) reviewed and approved.

## B. Quick fixes (no new wording needed)

5. **Send every "Book a conversation" button to the Book page.**
   - The header button and the "Contact" links (header and footer) currently go to the bottom of the home page (`#book`). On the Book page itself, they take visitors away from it.
   - Fix this in `src/components/Header.astro` and `src/components/Footer.astro`.

6. **Add a menu for phones and tablets.**
   - Below 1024px there is no navigation at all (`src/styles/components.css`, `.nav`).
   - Add a "Menu" button that opens a list: Pillars, Programme, About, Book. It must work with the keyboard, close with Esc, and fit the longer Spanish labels.
   - Update requirement 5.14 first.

7. **Rename the "Contact" menu item to "Book".**

8. **Replace the rounded pills in the "Included" row** with a plain list or a single line of items separated by dots (`.included` in `components.css`).

9. **Make the FAQ look less like a template.** Replace the "+" icons with the question numbers or a thin accent-coloured line.

10. **Fix the empty right half of the Book page on desktop.** Put the "what happens next" steps (item 22) there.

11. **Measure bookings in the visitor stats** (`src/scripts/stats.ts`, `book.astro`).
    - Record a "booking scheduled" event when Calendly confirms a booking (Calendly's `calendly.event_scheduled` message). Send no personal data.
    - Grant sets up the funnel in Umami: home page → booking button → Book page → booking, WhatsApp or form sent.
    - Add tracking tags to the website link in each social profile (for example `?utm_source=instagram`).
    - Grant keeps a private spreadsheet, not in this repo: one row per call, with the source, whether they attended and whether they became a client.

12. **Bring `REQUIREMENTS-STATUS.md` up to date.**
    - It says "last updated 24 Nov".
    - Requirement 15.1 is marked done, but the home page measured 91 on Lighthouse mobile against the target of 95.

## C. Wording changes (draft them, then Grant approves)

13. **Rewrite the hero headline so it's about the visitor.**
    - Current: "Science-based wellness, *built around your life.*" It names the category, not who it's for or what changes.
    - Recommended: "You know what to do. *Let's make it stick.*"
    - Alternatives:
      - "Feel as good as you function."
      - "For the mind that's still running *at midnight.*"
      - "Strong, rested and clear-headed, *as the years go by.*"

14. **Reorder the hero subhead** so it runs: who it's for, then what changes, then how.
    - Suggested: "For busy, capable people whose sleep, energy or body has slipped while work took over. Private 1:1 coaching online, over three to six months: the smallest routine that survives your busiest week, with the reasoning behind every practice."

15. **Say "evidence-informed" instead of "science-based"**, in the hero and in the home page title in `content/en/pages.md`. Some practices (Yoga Nidra, Kundalini) have mixed evidence, and the FAQ already says some parts are "simply experience".

16. **Bring back a short recognition section straight after the hero.**
    - Grant removed this on 6 November, so it needs his OK, and requirement 5.2 needs updating.
    - Use a short typeset list, not cards or icons. Suggested lines:
      - "Your mind is still running at 11pm, and you're awake again at 3."
      - "Tired through the day, even when you've slept."
      - "Stiff from sitting, and not as strong as you were."
      - "You've read the advice. The routine lasts until the first bad week."
      - To close: "None of that is a knowledge problem. It's a fitting-it-into-your-life problem. That's the part we work on."

17. **Add a "How I work" section between Pillars and Programme.**
    - Use three numbered notes, not cards. All three ideas come from `knowledge/offer.md`.
    - Suggested notes:
      - "I'll tell you how good the evidence is." For every practice: well supported, plausible, or simply experience.
      - "Start smaller than you think." The first routine is the one that survives your worst week. Sometimes that's five minutes.
      - "The aim is that you won't need me." You leave with a practice you can run on your own.

18. **Change the generic headings.**
    - "Your four pillars of wellness" → "Four places we might start" (or "What we work on").
    - "Questions people ask" → "Fair questions" (or "Before you book").

19. **Make the Energy pillar speak to daytime tiredness.**
    - Suggested description: "For the afternoons you're running on empty: energy, confidence in your body, and sexual wellbeing, talked about privately and plainly."
    - Consider a daytime example practice, such as a two-minute movement break between meetings. Move pelvic-floor awareness to the Programme page "Covers" list.

20. **Open the About teaser with why Grant's background matters to the client, not with the CV.**
    - Start with: "The science taught me to ask what's actually supported. Teaching taught me what people will actually do."
    - Cut the home-page fact list to four: two MSc degrees · 7 peer-reviewed papers · Kundalini yoga and SOMA Breathwork teacher · CMAS 3-star freediver. Keep the full list on the About page.
    - Rewrite the About page meta description so it speaks to the reader, not just credentials.

21. **Explain the specialist terms in plain words.**
    - "GIS (mapping and spatial data)"
    - "CMAS 3-star freediver (deep breath-hold training)"
    - "a guided lying-down rest (Yoga Nidra)"

22. **Show the path to starting as three steps** on the Book page and in the final booking section. The wording already exists in `pages.md`.
    - "Conversation: thirty minutes, free, on video."
    - "Written plan: the plan and the investment, by email."
    - "Start: we begin with Baseline."

23. **Add these FAQs, which come from the interviews:**
    - "I've tried before and it didn't stick." → "Most plans fail on a bad week, not on the plan. We design for that week first."
    - "Do I need a fitness tracker or data?" → "No. Some people like a baseline for a while; some find tracking makes them anxious. It's optional and light."
    - "Is the first call a sales pitch?" → "No. It's thirty minutes to see if this fits. If it doesn't, I'll tell you."
    - "I've never done yoga, and I'm not flexible." (Grant to answer.)

24. **Approve the voice scripts in `content/en/practices.md`, then record them.** The voice recordings for the breathing and body-scan widgets are already built and waiting for the audio files.

25. **Translate every approved change into Spanish** (`content/es/`).

## D. Layout and design

26. **New home page order:** Hero → Recognition (new) → Pillars → How I work (new) → Programme → About → Client stories → FAQ → Booking.

27. **Rethink the pillar symbol panels.**
    - Four equal tinted squares with a moon, stacked stones, a wave and a sun look like stock wellness icons.
    - Options: redraw them in the same thin-line style as the breathing widget, remove the panels, or keep them. Grant decides.

28. **Later: refine the full logo.** It reads as male, has AI artefacts, and only appears in the footer and on the About page.

## E. Technical

29. **Get home-page performance from 91 to 95 or more** (Lighthouse mobile).
    - Total blocking time is 370 ms, and the main thread spends 4.2 s working, mostly on style and layout.
    - Likely causes are the two always-moving widgets and the headline text animation (SplitText).
    - Start the body scan only when it scrolls into view, delay the headline animation until after the page has loaded, and check for layout work inside the animation loops in `pacer.ts` and `bodyscan.ts`.
    - Measure three runs and take the middle score.

30. **Add a pause to the looping widgets** (accessibility rule WCAG 2.2.2).
    - Suggestion: stop the background loop after three breaths (about 30 seconds) and show "Tap to breathe".
    - This reverses Grant's 11 November decision, so it needs his OK.

31. **On launch day:**
    - Set `comingSoon` to off and `indexing` to on.
    - Add the site to Google Search Console and submit the sitemap.
    - Check the FAQ in Google's Rich Results Test.

32. **Later: add short "evidence notes" pages** (requirement 4.4), one per real problem. For example: "Why longer exhales calm you down", "Can't switch off at night", "Stiff from sitting: why daily beats weekly".
    - Each note says what is well supported, plausible or experience, links 2–4 sources, and ends with a link to booking.
    - Grant writes these, and requirements 4.4 and 17 need updating first.

## F. Testing and research

33. **Test with 5–10 people from the target audience before launch.**
    - After 5 seconds on the home page, can they say who it's for and what it offers? Aim for 4 out of 5.
    - Ask them to rate credibility from 1 to 5, and how likely they are to book from 0 to 10.
    - Watch two of them book on their own phone without help.
    - Change what three or more people mention.

34. **Run five more interviews.**
    - Include at least two women, people aged 35–45, and someone who has paid for coaching before.
    - Ask what they'd expect it to cost and what would put them off booking.
    - Say what the interview is for at the start.
    - Keep transcripts out of this repo; add only anonymised phrases to `knowledge/client-language.md`.

## G. Questions Grant needs to answer (needed for section C)

1. Why did you leave research for coaching? One honest sentence.
2. What do you think conventional wellness gets wrong?
3. Name one practice the research strongly supports, and one popular one you think is overhyped.
4. How do you want to present Kundalini yoga to sceptical visitors, given the "no woo" positioning?
5. What did freediving teach you about breath that you now teach clients?
6. Which headline in item 13 sounds most like you?
7. Are you happy to bring back the recognition section (item 16) and add "How I work" (item 17)?
8. Without names: who has been your best-fit client so far, and what changed for them?
9. Optional: who is this *not* for? Would you show a price range? What's your own daily practice? Any opinion other coaches would disagree with?
