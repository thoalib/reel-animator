---
name: style-2d-parable
description: Style rulebook for wordless 2D parable reels (2D-P, 12–20 s) — a moral told by two cartoon characters with a reversal and a kind choice, no voice-over, sound and music only. Loaded by /reel-script and /reel-video; use directly when someone asks for a parable, a moral/life-lesson reel without words, or a stickman story.
---

# Style: wordless parable (`2D-P`)

Vertical 1080x1920, 24 or 30 fps, 12–20 s. No narration: two characters, one world that flips, one choice. The words live in the post caption.
Learned from the style of https://www.instagram.com/reel/Dfx4OGVN7Hy/ (V-Visuals). **Style only:** never reuse its story, characters or scenes, and never retell a famous fable beat for beat.

Read first: `Assets/README.md`, `Assets/cast/README.md`. The javascript-animation skill covers acting, blocking and storyboards.

**Scenes:** every set and background follows the `scene-design` skill: detailed, story-driven worlds, never flat colour backgrounds.

## 1. Beat sheet

| Act | Time | Job | Sound |
|---|---|---|---|
| SETUP | 0–4 s | Two characters; one makes an odd-looking choice, the other mocks it | ambience + laugh |
| TIME JUMP | ~0.5 s | One strong transition: lightning flash, season change, calendar flip | one hit (thunder, page-flip) |
| REVERSAL | 4–10 s | The world changes; the mocker pays for it | music enters |
| CHOICE | 10–14 s | The first one could gloat and chooses kindness | music swells |
| RELEASE | 14–16 s | Hug, smile or shared win; hold the last pose 1 s | laugh / applause |

- The moral must read with the sound off. Test: describe each beat in 5 words; if a beat needs words, redraw it.
- Local settings and props help reach (monsoon, fishing boats, fields, tea shops, festivals, school): pick them for the audience.
- Post caption: a 2-line recap + one question.
- Characters may make sounds (laugh, gasp, "hmm") but never speak sentences; text on screen only as "HA" style sound words.

## 2. Look

- One fixed wide shot per act; the camera drifts slowly (≈4 % push or gentle pan). 3–4 cuts total.
- Painted world drawn in code: gradient sky, sun/clouds, layered hills, paper grain multiply. Weather is seeded particles (rain, dust, leaves), never random per frame.
- Characters: the cast library or stickmen; exaggerated poses and faces (big laugh, wilting, kneeling, hug).
- Colour shift tells the story: cool blue-grey setup → warm orange reversal → soft warm release.

## 3. Sound (it replaces the script)

`Assets/sfx`: rain, thunder, wind, laugh-man, laugh-crowd, crowd-gasp, footsteps, applause. Music `Assets/music/emotional-*` or `hopeful-*`, entering at the reversal. Every visible action has a sound. Mix −14 LUFS.

## 4. Check

Watch the snapshots with sound off: can you tell the story? Each act is one clear picture.
