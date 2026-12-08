# Photo mock-ups: prompts for an AI image tool

Purpose: make rough mock-ups of the four photos the site needs, from Grant's own photos, to hand to a photographer
as a visual brief. They are **not** for the live site: AI images drift from your real face and body, get hands and
poses wrong, and would show things that never happened. The full brief for each slot is in
`knowledge/photo-slots.md`; the photographer should get both.

## How to do it

1. Pick an image tool that accepts your own photos as a reference (for example ChatGPT's image generation or Google
   Gemini; Midjourney works too with a character reference). Use your own account.
2. Upload 3–5 clear photos of yourself: face straight on, face in profile, and one or two full-length. Plain
   clothes, good light. **Don't put these in this repository** (it's public).
3. Paste the shared style line, then one slot's prompt. Generate a few, keep the closest, and note what's wrong
   ("too posed", "light too cold") for the photographer.
4. Ask for the stated shape (square, 4:5, 3:2, 16:9) so the mock-up matches the slot.

**Shared style (paste first every time):**
> Use the person in my reference photos; keep their face, build and age exactly. Documentary photograph, natural
> light, real place, slightly warm colour grade, calm and unposed. Plain tonal clothing in ink, stone or olive, no
> logos. No text, no filters, no studio backdrop.

## The four photos

The pillars use drawn symbols, not photos (Grant, 4 Dec 2026), so P07, P08, P10 and P11 aren't needed. If pillar
photos come back, they should show Grant helping a client (written consent needed), not Grant alone.

| Slot | Shape | Prompt |
|---|---|---|
| P03 Portrait (home About + About page) | 4:5 vertical | Chest-up portrait looking straight into the camera, warm and approachable, slight smile. Plain light wall or soft outdoor background, even daylight. |
| P04 Profile (About page) | 4:5 vertical | Head-and-shoulders side profile, thoughtful and serious. Hard side light from a window, dark background. Black and white. |
| P06 Online coaching (Programme) | 3:2 horizontal | Over-the-shoulder view of the person on a video call at a home desk, laptop screen visible with the other person blurred. Natural window light. |
| P16 Water texture (night section background) | 16:9 horizontal | No people. Calm water surface at dusk, low contrast and little detail, so text can sit on top when it's darkened. |

## For the photographer

Send the chosen mock-ups with `knowledge/photo-slots.md`, and say they show the **framing, light and mood**, not the
exact look. Ask for each photo in the shape above, plus an uncropped original; for P03, also a horizontal version.

## The remaining three (ChatGPT)

P03, P04, P06 and P16 are on the site as AI placeholders (8 Dec 2026). The prompt below is kept for reference; active photos are next (below). Upload 5–10 photos of yourself
to a new chat first (face straight on, side profile, one or two full-length; good light, no sunglasses), then paste
the prompt below. Name each download exactly as given and upload it to `src/assets/photos/` (`CONTENT-EDITING.md` →
Photos). Replace them with real photos before launch (`LAUNCH-CHECKLIST.md`).

"active-outdoors" has no place on the site yet; tell Claude where it should go.

```
I'm building my coaching website and need 3 placeholder images: two photos of me and one of water. The photos I've
uploaded are only a reference for my face, hair, build, skin tone and age: keep my likeness as close to them as you can.

Every image should look like a real documentary photograph: natural light, real places, a slightly warm colour
grade, calm and unposed. Plain clothes in dark ink, stone or olive tones, no logos. Natural hands and anatomy.
No text, watermarks, borders, filters or studio backdrops.

Make the images one at a time, in this order. After each one, tell me its file name, then wait for me to say "next"
(or ask for changes) before making the next.

1. work-call (wide): over-the-shoulder view of me on a video call at a home desk; the laptop screen shows another
   person, blurred. Notebook and pen on the desk. Natural window light.
2. active-outdoors (square): me outdoors mid-movement (carrying something heavy, climbing rocks or swimming) on a
   coast or mountain. Bright natural light; energetic and capable. Nothing sexual or suggestive.
3. texture-water (wide): no people. A calm water surface at dusk, low contrast and little detail, so text can sit on
   top of it.
```

## Six active photos (ChatGPT)

Wanted by Grant (8 Dec 2026); where they go on the site is still to decide. Same set-up as above: upload your photos
first, then paste this.

```
I need 6 more placeholder photos of me for my coaching website, each showing a different physical activity. The photos
I've uploaded are only a reference for my face, hair, build, skin tone and age: keep my likeness as close to them as you can.

Every image should look like a real documentary photograph: natural light, real outdoor places on the Mediterranean or
Atlantic coast, a slightly warm colour grade, candid and unposed, as if a friend took it. Plain sports clothes or
swimwear in dark ink, stone or olive tones, no logos. Natural hands, feet and anatomy, realistic technique.
No text, watermarks, borders, filters or studio backdrops. Nothing sexual or suggestive.

Make them one at a time, all square, in this order. After each one, tell me its file name, then wait for me to say
"next" (or ask for changes) before making the next.

1. active-freedive: me freediving in clear blue sea, a few metres down, gliding along a rocky reef with a mask and
   long fins, sunlight rays in the water.
2. active-mobility: me in a deep squat or hip-opening stretch on a wooden terrace by the sea, early morning light,
   strong and relaxed.
3. active-trail: me running along a coastal cliff path, mid-stride, sea below, bright late-afternoon light.
4. active-climb: me scrambling up warm volcanic or limestone rocks by the shore, hands on the rock, focused.
5. active-strength: me carrying a heavy smooth stone or kettlebell on a beach, upright posture, calm effort.
6. active-yoga: me in a flowing standing yoga posture on a beach at sunrise, arms extended, steady and balanced.
```
