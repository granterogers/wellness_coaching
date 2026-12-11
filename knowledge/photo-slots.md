# Photo slots

Every photo on the site has a slot. Until Grant supplies the real photo, the site shows a **descriptive placeholder**: a panel in the palette's texture tone with the slot's brief (below) set in mono type, e.g. "FIG. 01 — PORTRAIT · SOLO · MEDIUM CLOSE-UP · BY A WINDOW, MORNING LIGHT · LOOKING JUST OFF CAMERA". No stock photos, no grey boxes.

To replace: save the photo in `src/assets/photos/` with the slot's file name. The site picks it up automatically.

General direction (all slots): natural light, real places, slightly warm colour grade, plain tonal clothing (ink, stone, olive; no logos), calm and unposed unless stated. Shoot horizontal **and** vertical where marked.

| ID | File name | Where it appears | Subject | Framing & orientation | Setting & light | Mood / notes |
|---|---|---|---|---|---|---|
| P01 | `hero-wide.jpg` | Home hero (desktop) | Grant, solo | Medium close-up, waist up; **horizontal 16:9**; Grant on one third, empty space on the other two-thirds for the headline | Indoors by a large window, soft morning side light | Calm, present, looking just off camera; slight smile |
| P02 | `hero-tall.jpg` | Home hero (mobile) | Same as P01 | **Vertical 4:5** crop, head and shoulders, space above head | Same as P01 | Same moment as P01 |
| P03 | `about-portrait.jpg` | About page + home About teaser | Grant, solo | Chest up, **vertical 4:5**, looking directly at camera | Plain wall or soft outdoor background, even light | Warm, trustworthy, approachable |
| P04 | `about-profile-bw.jpg` | About page (secondary) | Grant, solo, side profile | Head and shoulders, **vertical 4:5**; converted to black and white | Hard side light from a window, dark background | Thoughtful, serious, "scientist" |
| P05 | `work-desk.jpg` | Approach section | Grant's hands, face partly visible or not at all | Close, over-the-shoulder, **horizontal 3:2** | Desk with notebook, pen, laptop or printed data; daylight | Focused; "the reasoning behind it" |
| P06 | `work-call.jpg` | Programme section | Grant on a video call (client blurred or out of frame) | Over-the-shoulder showing laptop screen, **horizontal 3:2** | Home workspace, natural light | Shows the coaching is online and 1:1 |
| P07 | `pillar-breathe.jpg` | Pillar: Calm | Grant, solo | Close-up of torso: hand resting on ribs/belly, eyes closed if face visible; **square 1:1** | Soft indoor light | Slow, quiet |
| P08 | `pillar-move.jpg` | Pillar: Strength | Grant, solo | Full body in a mobility or yoga posture (deep squat, hip opener or spinal wave); **square 1:1** | Wooden floor or outdoor terrace, morning light | Strong, fluid, unforced |
| P09 | `pillar-focus.jpg` | Not used (pillars reduced to four) | Grant, solo | Wide shot, small in frame, seated meditation on a cushion; **square 1:1** | Minimal room or by the sea; lots of empty space | Stillness |
| P10 | `pillar-restore.jpg` | Pillar: Sleep | Grant, solo, lying down | From directly above, lying under a blanket (Yoga Nidra); **square 1:1** | Dim, warm evening light | Deep rest; suits the dark "night" section |
| P11 | `pillar-vitality.jpg` | Pillar: Energy | Grant, solo | Medium-wide, outdoors, strength or dynamic movement (e.g. carrying, climbing, swimming); **square 1:1** | Coast or mountain, bright natural light | Energy, capability; **nothing sexual or suggestive** |
| P12 | `pillar-grow.jpg` | Not used (pillars reduced to four) | Grant, solo, from behind | Wide, walking away down a path; **square 1:1** | Nature path, golden hour | Forward movement, independence |
| P13 | `real-life.jpg` | Recognition section | No person, or hands only | Overhead still life, **horizontal 3:2** | Kitchen or café table: coffee, phone, notebook, keys | Ordinary busy life; "this has to fit around real life" |
| P14 | `retreat-group.jpg` | About page (teaching experience) | Group of 5–15 people, **from behind**, no identifiable faces | Wide, **horizontal 16:9** | Outdoors facing the sea or in a bright studio | Shared practice; written consent from participants |
| P15 | `instrument-hands.jpg` | About page or Voice section | Grant's hands only | Close-up, **horizontal 3:2** | Hands on harmonium, singing bowl, tanpura or drum; warm light | Sound and mantra side of the work |
| P16 | `texture-water.jpg` | Final CTA background (night section) | No people | Full-bleed, **horizontal 16:9**, must work darkened | Calm water surface at dusk | Quiet; text sits on top, so low contrast and detail |
| P17 | `texture-light.jpg` | Section divider / 404 page | No people | **Horizontal 3:2** | Morning light through linen or a window onto a wall | Gentle, abstract |
| P18 | `texture-stone.jpg` | Programme or Approach background detail | No people | Macro, **square 1:1** | Stone, sand or bark | Grounded, natural |
| P19 | `active-mobility.jpg` | About page, under the story | Grant, solo | Deep squat or hip opener, full body; **square 1:1** | Wooden terrace, warm morning light | Strong and relaxed |
| P20 | `science-field.jpg` | About page, beside the Lab notebook list | Grant, solo | Real photo from his marine science fieldwork; **square 1:1** | On a research boat at sea | Shows the science background is real |

Notes
- Not used on the current homepage (Grant, 6 Nov 2026): P01/P02 (hero photo removed) and P13 (Recognition section removed). The slots stay, so a photo can be added back later.
- Pillars use drawn symbols instead of photos (Grant, 4 Dec 2026: enough photos of Grant already), so P07, P08, P10 and P11 are not shown. A pillar shows its photo again if its `**Symbol:**` line is removed; any new pillar photo should show Grant helping a client (written consent), not Grant alone.
- Pillar slots follow the pillar IDs in content. If a pillar is renamed, added or removed, its slot is renamed, added or removed with it, and the brief is updated here.
- Minimum set before sharing the preview: P01/P02, P03, P06, one of P16–P18.
- Textures (P16–P18) may be AI-generated or from a free library; photos of Grant must be real (see `design-system.md`).
