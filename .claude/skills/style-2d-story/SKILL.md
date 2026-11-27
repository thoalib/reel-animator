---
name: style-2d-story
description: Style rulebook for 2D cartoon story reels (2D-S, 45–60 s) — a narrator tells a true story (money hacks, history, clever schemes) or characters act it out with their own voices; a cartoon cast drawn in code on simple 3D sets, one-word captions, a visual gag for every number. Loaded by /reel-script and /reel-video; use directly when someone asks for a cartoon story or animated story reel.
---

# Style: 2D cartoon story (`2D-S`)

Vertical 1080x1920, 30 fps, 45–60 s. One wild **true** story told without pausing; a 2D cartoon cast acts it out on 3D sets; captions one word at a time; every number becomes a picture.
Learned from the style of https://www.instagram.com/reel/DfMFp6IKWYJ/ (Ricks Clips). **Style only:** never reuse its story, characters, wording or designs.

Read first: `Assets/README.md` (licences) and `Assets/cast/README.md` (cast library).

**Scenes:** every set and background follows the `scene-design` skill: detailed, story-driven worlds, never flat colour backgrounds.

## 1. Story

- True and checkable: 2+ sources per claim in `facts.md`; cut or hedge ("reportedly") what can't be confirmed. (A fictional story is fine only if the user asks; say "a story" not "true story" in the caption.)
- About 2.6 words/s (45 s ≈ 115 words, 60 s ≈ 150).

| Beat | Time | Job |
|---|---|---|
| HOOK | 0–6 s | The strange action, stated plainly. No intro, no "did you know". |
| SETUP | 6–18 s | Someone's question + the deal or loophole, with one clear number. |
| MATH | 18–28 s | Why it's genius in one calculation + the scale. |
| OBSTACLE | 28–37 s | A problem and a ticking clock. |
| TWIST | 37–46 s | The clever move that solves it. |
| PAYOFF | 46–60 s | The big number + the happy ending. The payoff is the end: no outro. |

Short sentences, past tense, plain words, one number per beat.

## 2. Voice modes (pick one in the script)

- **Narrator only** (default): one fast narrator; characters react with faces and poses, mouths closed or smiling.
- **Narrator + character lines**: the narrator carries the story; 1–4 short quoted lines are spoken by characters in their own voices (a second/third ElevenLabs voice). The speaking character's mouth uses `talkMouth(t, words)` with that line's word timings; the listener reacts.
- **Dialogue scene**: two characters talk; no narrator in that scene. Alternate shots (over-the-shoulder / two-shot / reaction close-up), cut on the speaker change, speech bubbles optional.

## 3. Shots and look

- A new shot every **~2 s** (never over 3.5 s). Cut on sentence or clause starts.
- **Cast:** `Assets/cast/cast.js` (`person`, `CAST`, `prop`, `walkPose`, `talkMouth`, `bubble`, `arcPath`). One main character per reel in one outfit throughout; override outfit colours per story.
- **Sets:** simple Three.js scenes behind the cast (room, shop, road, office, exterior), re-coloured per location, one lighting family.
- **Shot mix:** wide establishing → medium two-shot → close-up reaction → full-screen gag insert (object on a plain backdrop) → back. Vary framing every cut.
- **Number gags:** price tag, counter racing up, coin dropping, calendar with a circled date, pile that grows.
- Camera: slow push-in (≈6 %) inside every shot, a 4 % settle on each cut. No spins or whip pans.

## 4. Captions

One word at a time on the word timings: Inter ExtraBold 74 px, white, 12 px dark stroke (`paint-order: stroke fill`), soft shadow, 1.18→1 pop in 0.12 s. Centred, top ≈ 840 px (above heads; move if a face is there). Strip trailing punctuation. Numbers as digits.

## 5. Sound

- Music bed −22 to −26 dB under the voice (`Assets/music/quirky-*`, see manifest); fade out over the last 1 s.
- A sound on every visible action: `pop` swaps, `whoosh-short` on cuts (80 ms early), `coin`/`cash-register` money, `boing`/`slide-whistle` gags, `ding-idea` ideas, `car-drive` travel, `chime`/`applause` payoff.
- Final mix −14 LUFS, true peak ≤ −1 dBTP.

## 6. Build notes

A template HTML with `{{CAPTIONS}}`, `{{SFX}}`, `{{WORDS}}` placeholders, filled from `vo/words.json` by a small script, so a new voice take re-times everything. Per frame (all from the seek time): redraw each character with `cast.js` onto its own card canvas, render the Three.js set with the character cards inside it (see `scene-design` §2, "Characters as cards"), then draw rain and other front overlays in 2D.

## 7. Check

Snapshot every shot's action beat: faces never covered by captions, props in hands (anchors), no character cut by the frame edge, the speaking character's mouth moves only on its own words.
