---
name: style-footage
description: Style rulebook for footage / talking-head reels (FT, 45–90 s) — the person on camera explains tips, a list or a story, carried by bold keyword titles, frequent full-screen cartoon or B-roll cutaways, a warm grade and tight jump cuts. Loaded by /reel-script and /reel-video; use directly when someone wants to edit their own talking-head video.
---

# Style: footage / talking head (`FT`)

Vertical 9:16, 1080x1920, 30 fps. One person talking to camera; something new on screen every 1–3 s, but it never feels frantic, because type, colour and motion stay restrained.

**Style only, never content**: when studying other creators, never reuse their words, titles, topics, images, graphics, layouts-as-artwork or the creator's catchphrases / call-to-action word. Look at them for rhythm, not for things to copy.

Tools: **video-use** for transcription, cutting, grading and caption timing. **HyperFrames** for titles, graphics, cartoon animation and camera moves. Assets come from `Assets/` (read `Assets/README.md` first).

**Scenes:** every set and background follows the `scene-design` skill: detailed, story-driven worlds, never flat colour backgrounds.

## 1. Pacing

- Average shot length **1.5–2.5 s** (lists and tips: faster, about 1.2 s; stories: about 2.5 s). Never hold one framing more than 4 s.
- Cut out every breath, pause, "um" and false start. No silence anywhere: the music bed covers every join.
- Talking-head jump cuts alternate **wide (waist-up) ↔ tight (chest-up, about 1.25–1.4x punch-in)**. Never cut from one framing to the same framing.
- About **40–50 % of runtime is cutaways** (full-screen graphic, cartoon, B-roll or split-screen). Return to the face for every emotional or "you" line.
- Ending: one takeaway card **or** one call to action, then out. No outro, no logo sting. Last 1.5 s holds still so the loop is clean.

## 2. Hook (0–3 s)

1. The speaker talks from frame 1. No intro, logo, or "hey guys".
2. By **~0.7 s** a **hook title** lands in the top third: number + noun, or the emotional keyword (e.g. a count, a time, a promise). Bebas Neue, huge, with an entrance (scale 1.15→1 with blur 12px→0, 0.35 s, ease-out) and an impact sound.
3. One small **retention device** under it: a countdown / progress bar, a row of dots filling to the list count, or icons flying in to settle into a row.
4. At **2.0–3.5 s**, the first hard cut to a full-screen striking visual (cartoon scene or the user's B-roll) with a whoosh.

## 3. Captions (two layers)

**Normal captions** (every spoken word)
- Font **Inter SemiBold** (600), sentence case, white `#FFFFFF`, no box. Shadow: `0 2px 12px rgba(0,0,0,.55)`.
- Size **60 px** (at 1080 wide). 1–4 words per line, one line; break on natural phrases.
- Position: horizontally centred, **baseline at ~57 % of height** (over the chest, below the face). On split-screen, on the seam. On full-screen graphics, centred on the empty area.
- Word-by-word reveal synced to word timestamps (each word fades in over 80 ms, slight 6 px rise). Previous phrase hard-clears at the next phrase.
- Emphasis without a title: bump the key word to **84 px** Inter Bold, or add a hand-drawn accent-colour underline / circle drawn on in 0.3 s.

**Keyword titles** (1–2 per sentence at most, about every 6–10 s)
- Font **Bebas Neue**, ALL CAPS, **170–220 px**, width about 80 % of the frame, in the **top third** (above the head), never covering the face.
- Optional lead-in line above in Inter SemiBold 40 px lower case ("one of my", "that's").
- Fill: white with soft glow (`0 0 30px rgba(255,255,255,.45)`) **or** the video's accent colour. A subtle grain/texture fill is allowed.
- Exit: fast fade + 8 px blur (0.2 s), or cut away with the shot.

**Section numbers** (list videos): a giant cream `#F3E9D2` Bebas numeral (about 900 px tall) behind or beside the speaker with a small "/5" beside it. Same placement every time.

## 4. Colour

- Grade: warm, dark, soft contrast. Lifted blacks a touch, highlights rolled off, skin warm, background in deep amber/brown. Saturation slightly down except skin.
- **One accent colour per video**, picked to match the footage and topic (it varies per video). Method: look at the graded frames, then pick the accent that contrasts with the dominant tone and fits the mood:
  - Warm/orange footage + calm, tech or "secret" topics: electric blue `#3B82F6` or cyan `#38BDF8`
  - Warm footage + energy, money or wins: gold `#F5B400`
  - Serious, warning or emotional: deep red `#D7263D`
  - Growth or health: green `#22C55E`
  - Cool/blue footage: amber `#FF9F1C` or coral `#FF6B4A`
- Use the accent only for: keyword titles (sometimes), underlines/circles, glows in cartoons, progress bars, highlighted UI. Everything else is white, cream, black, or greys.
- Full-screen graphic backgrounds: near-black `#0E0E10` to charcoal `#1C1C1F` with a soft radial vignette, **or** a deep version of the accent (e.g. dark red `#5A0D14`) with a central light glow.

## 5. Cutaways: graphics, cartoons, B-roll

**No AI-generated images, anywhere.** Sources in order:

1. **User B-roll** given in chat. Use it first, copy it into `Assets/broll/`, grade it to match.
2. **Animated cartoon scenes and illustrations**, built in HyperFrames (SVG / canvas, see the `hyperframes` skill, `references/types/character.md`): flat-shaded characters and objects with a hand-drawn line "boil" (redraw at 12 fps), squash and stretch, anticipation and overshoot. Use a limited palette (charcoal, cream, one accent), soft grain, and a dark vignette so they sit in the moody look. Metaphors over literal: a key unlocking, a plant growing, a crowd with one figure lit in the accent colour.
3. **Clean UI mockups** rebuilt in HTML (chat bubbles, notes, a list card, a timer) on charcoal. Never screenshots of real brands unless the user supplies them.
4. **Glass/3D-style icons** in a row, flown in and settling with stagger (from the HyperFrames registry).

Formats to rotate:
- Full-screen cutaway (most common).
- **Split screen**: graphic in the top 50 %, speaker in the bottom 50 % (speaker reframed to the face). Good for explaining a concept while the speaker keeps talking.
- Speaker with an overlay (icons, a card, a number) floating beside them.

Never use clips from films, anime, TV or other creators. Never.

## 6. Camera movement (make it look shot, not slid)

- Talking head: framing changes happen **on the cut** (punch-ins), not as slow zooms. Optional 1–2 % slow drift per shot to avoid a dead frame.
- Every still or graphic cutaway moves: **slow push-in 100→108 %** over the shot, or slow lateral drift 2–3 % with a matching slight parallax between layers (foreground faster than background).
- Accent moments: a **snap zoom** (100→115 % in 0.18 s, ease-out, with 2–3 frames of motion blur) on the punchline word, and at most 2–3 per reel.
- Camera shake only on impact moments: 0.25 s, small amplitude (6–10 px), damped. Never constant.
- Transitions: mostly hard cuts. On a section change, a whoosh-masked **whip/blur slide** (0.2 s) or a scale-through-the-title. No dissolves, no 3D cubes, no star wipes.
- Use real easing (ease-out for arrivals, ease-in for exits, springs for UI). Add motion blur on any fast move. Nothing moves linearly.

## 7. Music and sound

- **Music bed**: continuous, cinematic / ambient / soft electronic, no vocals, sitting about **−18 to −20 dB under the voice** (HyperFrames bed volume about 0.12). It never stops; duck it a little more under dense speech, lift slightly on full-screen cutaways without speech.
- Take music from `Assets/music/` first. If nothing fits, find a royalty-free track (CC0, Pixabay licence, or CC BY with credit), **ask the user before downloading** (name, source, size), save it to `Assets/music/` and add a licence-log line. Tell the user any credit line for the caption.
- Or the user adds a trending track inside Instagram at upload, in which case export the voice-only version too.
- **SFX** from `Assets/sfx/` (see `manifest.json`), about 0.35 volume, always under the voice:
  - `impact-bass-1` on hook and keyword title slams
  - `whoosh` / `whoosh-short` on cuts to full-screen graphics and slides
  - `pop` / `click-soft` on icons, chips, dots and caption emphasis
  - `sparkle` or `ping` on a reveal / "aha"
  - `riser` ending on a big reveal (start at reveal − 10.03 s)
  - Rule: max about one SFX per 2 s. Not every caption word gets a sound.
- Master: **−14 LUFS integrated**, true peak ≤ −1 dBTP, voice compressed (loudness range about 3 LU), de-essed, light high-pass at 80 Hz.

## 8. Workflow for each reel

1. Inventory `Raw/`, transcribe with video-use, propose: hook line, cut list, title words, cutaway plan (which lines get which visual), accent colour, music mood. **Get the user's OK before rendering.**
2. Rough cut (silences and retakes out, punch-in pattern) → grade → caption timing.
3. Build titles, cartoons, UI and camera moves in HyperFrames; render cutaways at 1080x1920 30 fps.
4. Assemble, sound design, mix to −14 LUFS.
5. Check: no face covered by titles, captions in safe area (top 220 px and bottom 380 px kept clear of key text for Instagram UI), no black frames, audio has no gaps, every asset is in the licence log.
6. Export to `Exports/<name>_v<N>.mp4` (H.264 high, 1080x1920, 30 fps, about 16 Mbps, AAC 320 kbps).
