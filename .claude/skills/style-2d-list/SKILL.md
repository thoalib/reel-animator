---
name: style-2d-list
description: Style rulebook for list / showcase reels (2D-L, 15–25 s) — one subject shown in N versions (styles, types, options, tools, foods) with a numbered list on screen, the voice naming each item, and a "which one?" or comment-keyword ending. Loaded by /reel-script and /reel-video; use directly when someone asks for an "N types / N styles / N things" reel.
---

# Style: list / style showcase (`2D-L`)

Vertical 1080x1920, 30 or 60 fps, 15–25 s. One subject, many versions, one fixed template.
Learned from the style of https://www.instagram.com/reel/DgKRNgPSUid/ (Tonistelk). **Style only:** never reuse its title wording, layout artwork or subject. That reel used AI images; we never do: every version is drawn in code, rendered in 3D, or the user's own footage.

**Scenes:** every set and background follows the `scene-design` skill: detailed, story-driven worlds, never flat colour backgrounds.

## 1. Script

```
HOOK  : "[N] [things] for [goal]" as the big title, item 1 already playing at frame 0
TEASE : on the word "[N]", flick through every item (~0.14 s each)
LIST  : the voice says only each item's name; the list on screen highlights it
OUTRO : grid of all items + one line: "Which one…? Comment your pick" (or a comment keyword)
```
5–10 items, 1.0–1.6 s each. The switch lands on the first syllable of each name.

## 2. Template

- Title at the top (top ≥ 290 px so the Reels UI doesn't cover it); numbered list on the left (inactive dim, active in the accent colour, nudged right); a 9:16 card (≈450x800) on the right, inside 1250 px.
- Background: a designed environment that fits the subject (`scene-design`), e.g. a kitchen counter with utensils and steam for foods, an artist's desk with brushes and paper for art styles, a workshop wall for tools. Dim and blur it slightly behind the list and card so they stay readable. Accent colour per video.
- Each card's content is a full detailed scene of that version, not an object on flat colour.
- On every switch: hard cut inside the card + 3.5 % pop + `whoosh-short`; no transition effects.
- Outro: tiles stagger in (0.05 s apart) into a 4x2 or 3x3 grid; the CTA text replaces the title.

## 3. Making the versions

Define the subject once as data (a pose function, a scene, a product), then write one renderer per version. Art-style lists: flat, cartoon outline, pixel (draw small, scale up without smoothing), comic (ink + halftone + burst), storybook (wobbly lines + paper grain), blueprint, stickman, clay 3D (Three.js capsules + soft shadows). Other subjects (foods, apps, gear): cast-library scenes, Three.js models or the user's footage.

## 4. Sound and check

Light music bed (`Assets/music/upbeat-*`, ≈ −24 dB under the voice), whoosh per switch, pop when the grid lands. `npx hyperframes check`, snapshot every item, render, −14 LUFS.
