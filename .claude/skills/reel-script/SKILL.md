---
name: reel-script
description: Write a reel's checked facts, script and full scene-by-scene shot list — asks for topic, style, language, length and an optional reference reel, picks the voice mode (narrator, character dialogue, wordless or on-camera), designs the characters, sets and props, and stops for approval before any animation. Run with /reel-script [topic].
argument-hint: "[topic or story] [style code] [language] [length]"
---

# /reel-script

Write the plan for one reel (1080x1920, 30 fps). **Do not generate any voice, music or animation here.**

Read first:
- `README.md` (the styles and the rules)
- `Assets/README.md`
- `Assets/cast/README.md` (look at `Assets/cast/cast_sheet.png`)
- `Assets/music/manifest.json` and `Assets/sfx/manifest.json`
- `Assets/voices.md`

## 1. Ask (one message, only what wasn't given)

1. **Topic or story.** One line.
2. **Style:** 3D-X / 3D-W / 3D-D / 2D-S / 2D-P / 2D-L / FT, a style added with /reel-study, or "suggest one" (use the table below).
3. **Language** of the voice: any language ElevenLabs `eleven_v3` speaks. Captions are English unless the user wants them in the same language.
4. **Length** in seconds.
5. **Reference reel (optional):** a URL or a `References/<folder>/study.md`.
   - With a URL that hasn't been studied: run the /reel-study steps 1–4 first. Skip the new-skill step unless the user wants it.
   - Then write **a new script on the user's topic in that reel's structure**: its beats, pace, shot rhythm, caption style and sound pattern.
   - Never its topic, words, characters, jokes or CTA.
   - If the user gives only a reel and no topic, suggest 3 original topics that suit that structure and let them pick.

**Which style fits?**

| The idea sounds like… | Style | Voice | Length |
|---|---|---|---|
| A myth about how a machine, the body or a device works | `3D-X` | narrator | 40–60 s |
| A journey or process across places | `3D-W` | narrator | 40–60 s |
| A size, amount, price or growth comparison | `3D-D` | narrator | 30–50 s |
| A true story with people, a deal, a twist and a payoff | `2D-S` | narrator and/or characters | 45–60 s |
| A moral you can show without words | `2D-P` | none | 12–20 s |
| "N types / N styles / N things" | `2D-L` | names only | 15–25 s |
| The user on camera: tips, a list or their story | `FT` | their own | 45–90 s |

If an idea fits two rows, pick the one that can be **shown** best, not told. Then load that style's skill (`style-3d-explainer`, `style-2d-story`, `style-2d-parable`, `style-2d-list` or `style-footage`) **and the `scene-design` skill**: every reel needs detailed, story-driven scenes.

## 2. Brief

Create `edit/<yyyy-mm-dd>-<slug>/brief.md` with:
- topic, style code, language, length
- target word count, from the style's words per second
- the voice mode
- the reference (if any)
- the accent colour (hex + one-line reason; one per video)

**Voice modes** (pick what fits the content; mixing is allowed scene by scene):
- **Narrator only:** one voice-over; characters act and react.
- **Narrator + character lines:** short quoted lines in the characters' own voices.
- **Dialogue:** characters talk to each other with no narrator, lip-synced with `talkMouth`.
- **Wordless:** music and sound effects only (2D-P).
- **On camera:** the user's own footage (FT).

## 3. Facts (`facts.md`)

- Research with web search. List every claim and number that will be said or shown, each with 2 independent sources (title, URL, date read).
- Mark anything unconfirmed as CUT or HEDGE.
- A fictional story is fine only if the user asks for one; the caption must then not call it true. For 2D-P, the story must be original, not a famous fable retold.

## 4. Cast, sets and props (`cast.md`)

**Voice cast** (skip for wordless and footage reels). Follow the casting rules in `Assets/voices.md`:
- **Single voice-over:** one narrator voice for the whole reel, chosen for the tone (calm explainer, energetic storyteller, upbeat list).
- **Several speaking characters:** the narrator (if any) plus **one distinct voice per speaking character**. Contrast gender, age and pitch so viewers can tell them apart, and match each character (a kid sounds young, a grandfather older, a boss firm). Never give two characters in one scene the same voice. 3–4 voices per reel at most.
- Write a table: `| Speaker | Role | Voice brief (gender, age, accent, tone) | Voice ID | Stability |`. Fill Voice IDs from the roster in `Assets/voices.md`. If a role has no match, **ask the user** to pick one: elevenlabs.io → Voices → filter by language, gender, age and use case (narration / conversational / characters) → copy the Voice ID. Add each new voice to the roster.
- Every chosen voice must speak the reel's language well with `eleven_v3`. /reel-video tests one short line per new voice before generating the full script.

**Characters** (reuse a saved `Library/characters/` entry if the user wants a recurring character):
`| Name | Role | Built from | Outfit / colours | Expressions used | Voice (from the voice cast, or none) |`
- "Built from" is a cast.js base (`CAST.hero`, `chettan`, `chechi`, `appooppan`, `kid`, `boss`, `friend`) with overrides, or NEW (describe it in one line; it will be drawn in code).
- 3D-X/W/D can use people as 2D cards in the 3D world, or none.
- Keep one main character in one outfit for the whole reel.

**Sets:** first check `Library/README.md` for saved sets, characters and props whose tags fit the story; reuse one only if it truly fits, re-dressed for this story. Then write one **scene design sheet** per location, following the `scene-design` skill: context (where, when, who, mood), 5 depth layers, 8+ specific dressing objects, story props, foreground framing, the light, the atmosphere, background life, the palette and any story variants. Build it from the story's own elements (its place, era, people and events). Never a flat colour or a generic room. Even a wordless or list reel gets a designed world for its cards and scenes.

**Props:** the cast.js prop names (chai, phone, rupee, coin, bag, keys, bulb, box, calendar, umbrella, cup, paperclip, pen, knob, stove, car, house, arrow-up, arrow-down, question, exclaim), or NEW with a one-line description.

## 5. Script (`script.md`)

Use the style's beat structure, as a table:

`| Beat | Time | Speaker (narrator / character name / none) | Line (in the voice language) | English meaning | On-screen caption (digits) |`

- Dialogue lines name their speaker.
- Wordless beats describe the action in 5 words or fewer.
- Give the character count per voice and in total (ElevenLabs free plan ≈ 10k characters a month), plus the expected duration.

## 6. Shot list (`shotlist.md`)

One row per shot. Shot length follows the style (most styles: a new shot every 2–2.5 s; 2D-P: 3–4 long shots; 2D-L: one shot per item).

`| # | Time | Voice line / speaker | Set (+ variant, and what's visible in the background) | Characters + pose / expression / action | Props | Animation + camera move | Caption | SFX (file) | Music cue | Technique |`

- **Characters column:** who is in frame, where (left / centre / right, near / far), their pose and expression, and what they do. Say who talks (mouth moves) and who reacts.
- **Animation + camera:** the move, e.g. "slow 6 % push-in", "drone top-down → chase", "hard cut + 4 % settle", "x-ray fill: engine turns beige on 'power'".
- **SFX and music:** only files in the manifests. Mark anything else NEW; /reel-video asks before downloading it.
- **Technique**, one of:
  - `2D-canvas` (cast.js)
  - `3D-three` (a Three.js set or x-ray)
  - `2D-on-3D` (the cast over a Three.js set)
  - `HTML type`
  - `footage`
  - `Blender` (only for photoreal shots; /reel-video installs it on request)
- **For 3D-X:** say which part is cyan ghost, beige power or coral heat, and on which word the colour moves.
- **Under the table:** the total number of shots, the average shot length, every NEW item, and where the accent colour is used.

## 7. Self-check

Before showing the user, confirm:
- The hook lands in the first 3 s with the sound off.
- Every number has a picture or gag.
- No shot runs longer than the style allows.
- Captions avoid faces and the Instagram UI (top 220 px and bottom 380 px kept clear).
- Each speaking character has its own voice in the voice cast, distinct from the others in the same scene.
- Every set has a full scene design sheet (no flat or generic backgrounds), and each new location gets an establishing shot.
- 2D-P reads with no sound.
- No reference content is copied.
- No AI images are planned.

## 8. Approval gate

Show the brief, cast, script and shot list in chat, then ask: **"Approve, or what should change?"** Iterate until the user approves. Then write `APPROVED <date>` as the first line of `script.md` and `shotlist.md`.

End with: "Next: `/reel-video edit/<folder>`".
