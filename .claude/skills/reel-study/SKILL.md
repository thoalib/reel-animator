---
name: reel-study
description: Study the STYLE of a reference reel from its URL — downloads it with yt-dlp, finds the cuts, makes contact sheets, transcribes the voice, measures loudness and the sound spectrum, breaks it into beats / look / captions / sound, and maps it to one of the kit's styles or writes a new style skill. Style only, never the topic or art. Run with /reel-study <reel URL>.
argument-hint: "<reel URL> [what you like about it]"
---

# /reel-study <URL>

Study *how* a reel is made, never *what* it says. The download is a private study copy in `References/`: never re-post it or any part of it.

If no URL was given, ask for one. Read `README.md` (the styles table) and every `style-*` skill first.

## 1. Download

- Folder: `References/<creator-handle>-<reel-id>/`. In it, run:
  `yt-dlp -f "bv*+ba/b" --merge-output-format mp4 -o "reel.%(ext)s" --write-info-json "<URL>"`
- If the site refuses (a login wall), ask whether to retry with `--cookies-from-browser <their browser>`. Never ask for a password.
- Run `python3 scripts/media.py info reel.mp4` and keep the result.

## 2. Look

- `python3 scripts/media.py cuts reel.mp4`: shot count, and average / longest / shortest shot length. If soft cuts are missed, re-run with `--thresh 0.2`.
- `python3 scripts/media.py sheet reel.mp4 --shots cuts.json --out sheet_shots.jpg`: one frame per shot.
- `python3 scripts/media.py sheet reel.mp4 --every 1 --out sheet_1fps.jpg`: one frame per second.
- **Look at both sheets.** Describe:
  - 2D / 3D / footage / mixed
  - the palette (hex values)
  - the line and shading style
  - how the characters are built
  - the sets and lighting
  - the camera moves and transitions
  - where text sits (safe zones)
  - the scene detail: depth layers, set dressing, background life, how much each frame tells about place and time (compare against the `scene-design` skill)

## 3. Listen

- Transcribe with word timestamps using video-use's transcribe helper (ElevenLabs Scribe). Say the expected cost first. If there's no speech, say so.
- Pace: words per second, pauses, language mix.
- `python3 scripts/media.py loudness reel.mp4`: integrated LUFS, LRA, true peak.
- `python3 scripts/media.py spectrum reel.mp4`, then look at `spectrum.png`. Is there a music bed under the voice? Where are the hits, risers and drops?
- `python3 scripts/media.py silence reel.mp4`.
- Sound list: the voice (narrator / characters / none), the music (mood and its level relative to the voice), and every sound effect with its time and the on-screen action it matches.

## 4. Write `study.md`

- **Beat table:** `| Beat | Time | Job (in generic words) | Shots | Sound |`
- **Look:** framing, shot types, camera moves, colour meaning, characters, sets.
- **Captions:** font guess, px size at 1080 wide, position (top px), words per chunk, animation, colours, stroke or shadow.
- **Voice mode:** narrator only / narrator + character lines / dialogue / wordless.
- **Pace numbers:** shots per 10 s, words per second, the time the hook lands.
- **What makes it work:** 3 bullets.
- **Copy-risk list:** what is THEIRS and must never be reused (topic, catchphrases, characters, logos, signage, specific jokes, the CTA wording).

## 5. Map it

- **If it fits an existing style** (3D-X / 3D-W / 3D-D / 2D-S / 2D-P / 2D-L / FT):
  - Say which one and why, and what differs.
  - Propose small edits to that `style-*` skill as a diff, and apply them only after a yes.
- **If nothing fits** (a different build method, beat shape or pacing):
  - Propose a new style: a family (3D / 2D / footage), a code, a name and a one-line description.
  - After a yes, write `.claude/skills/style-<slug>/SKILL.md` in the same shape as the others: beats / voice / look / captions / sound / build notes / check.
  - Add the line "Learned from the style of <URL>. **Style only**…".
  - Add a row to the styles table in `README.md`.
- **Never use AI images**, even to recreate a look. If the style depends on them, translate it into something drawn in code or rendered in 3D, and say so.

## 6. Optional proof

Ask first. Build a 5–8 s test on an UNRELATED topic the user picks, using the new or updated skill. Render it to `References/<folder>/test.mp4`. Don't generate a voice unless the user says yes.

Finish with:
- the style it maps to
- the 3 things that make it work
- the files written
- the copy-risk list
- "Next: `/reel-script` (you can pass this reel as the reference)".
