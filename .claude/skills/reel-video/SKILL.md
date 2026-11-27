---
name: reel-video
description: Produce a reel from an APPROVED script — generates the voice(s) with ElevenLabs and word timings, builds the HyperFrames animation in the chosen style (3D Three.js, 2D cartoon cast, footage edit, or Blender when asked), reviews snapshots, renders, masters to −14 LUFS and drafts the Instagram caption. Run with /reel-video edit/<reel-folder>.
argument-hint: "edit/<reel-folder>"
---

# /reel-video edit/<folder>

## Output

- `Exports/<slug>_v<N>.mp4`: 1080x1920, 30 fps, H.264 high, about 16 Mbps, AAC 320 kbps.
- `edit/<slug>/caption.md`.

If no folder is given, list the `edit/` folders that have an approved script and ask which one.

## Read first

- the reel's `brief.md`, `facts.md`, `cast.md`, `script.md` and `shotlist.md`
- the style skill named in `brief.md`
- the `hyperframes` skill
- `Library/README.md` (if `cast.md` reuses a saved set, character or prop)
- the `scene-design` skill (the quality bar for every background and set)
- `Assets/README.md`, `Assets/cast/README.md`, both manifests, `Assets/voices.md`

**STOP** if `script.md` or `shotlist.md` doesn't start with `APPROVED`. Tell the user to finish `/reel-script` first.

## 0. Disk

Run `df -h .`. Under 3 GB free: stop and say so. Each render needs 1–2 GB of scratch space.

## 1. NEW items

For each NEW asset in the shot list (music, SFX, model, HDRI):
- Propose a source with its licence, size and URL. Allowed: CC0, Pixabay Content License (not Content ID registered), CC BY with credit.
- Wait for a yes, then save it in `Assets/<type>/`, add it to the manifest, and add a licence-log line.

NEW characters and props are drawn in code in the cast.js style. Never AI images.

## 2. Voice

Skip this step for wordless and footage reels.
- Use the **voice cast** table in `cast.md` (one narrator voice for a single voice-over; one distinct voice per speaking character). If any speaker has no Voice ID, stop and ask the user to pick one (see `Assets/voices.md`).
- **New voice test:** for any voice not used before in this language, generate one short line (about 60 characters) and let the user listen before the full generation.
- Write each speaker's text to `edit/<slug>/vo/<speaker>.txt`. For dialogue, write one file per line, e.g. `line03_amma.txt`.
- Run `python3 scripts/tts.py --text-file ... --dry-run` on each file. Show the total characters and wait for a yes. The free plan is about 10k characters a month, so make one take per approved script.
- Generate: `python3 scripts/tts.py --text-file vo/<speaker>.txt --voice <that speaker's ID from the voice cast> --out edit/<slug>/vo --name <speaker> [--lang <code>] [--speed 1.2]`
  - Model `eleven_v3`. For Malayalam, use `--lang ml` and never `eleven_multilingual_v2`.
  - Non-English narration usually gets `--speed 1.2`. English gets no speed-up unless it's slower than about 2.6 words/s.
  - The script normalises each file to −16 LUFS and writes `<name>_words.json`, already corrected for the speed-up.
- Dialogue: place each line on the timeline one after another (with a 0.1–0.25 s gap) and offset its word timings to match. Each character's mouth uses `talkMouth(t, words)` with **their own** words only.
- Re-time the shot list to the real voice, cutting on word starts.
- Optional check: transcribe it back (video-use) and diff the transcript against the script.

## 3. Build in HyperFrames (`edit/<slug>/hf/`)

- Copy `templates/hf-base/` to start.
- Copy into its `assets/`:
  - `Assets/lib/three.module.js` → `assets/lib/` (vendored r170; never load three from a CDN)
  - the fonts used → `assets/fonts/`
  - `Assets/cast/cast.js`
  - the voice mp3s, the music and the SFX
- Pin one HyperFrames version in `package.json`.
- **Build the sets first**, from the scene design sheets in `cast.md`, each as its own module `hf/sets/<set-name>.js` exporting `build(scene, THREE, opts)` (so it can be saved to the library later): all layers, dressing, story props, light, atmosphere and background life (`scene-design` §2). Snapshot each empty set and check it against the sheet before adding characters.
- Then build shot by shot from the shot list, following the style skill. Everything is a pure function of the seek time: seeded noise, never `Math.random()` per frame.
- Captions follow the style's caption rules, with digits for numbers, inside the safe zones and never over a face.
- Use the accent colour from `brief.md`, only where the style allows it.

**Build method for each family:**
- **3D (3D-X / 3D-W / 3D-D):**
  - Three.js renders to an off-screen canvas and is composited onto the stage canvas each frame.
  - The x-ray uses the fresnel ghost shader with the colour meaning (cyan / beige / coral).
  - Use the threejs-* skills.
- **2D (2D-S / 2D-P / 2D-L):**
  - On Three.js sets, the cast.js characters are cards inside the 3D scene (`scene-design` §2), so depth and fog work. On painted 2D sets, draw them back to front. Props attach to the hand anchors; bubbles and weather go on top.
  - A template with `{{CAPTIONS}}`, `{{SFX}}` and `{{WORDS}}` filled from the words files lets a new voice take re-time everything.
  - The javascript-animation skill covers acting and staging.
- **Footage (FT):**
  - Use video-use for the transcript, cuts, grade and caption timing.
  - Use HyperFrames for titles, cutaways and camera moves.
  - Normalise the dialogue to −16 LUFS first.
- **Blender (photoreal shots):**
  - If Blender isn't installed, explain the cost (30–50 GB free disk; 1–2 h of setup) and offer the Three.js version instead.
  - Install only after a yes: the official LTS build for the system from blender.org (macOS .dmg, Windows .msi or `winget install BlenderFoundation.Blender`, Linux .tar.xz; never a mirror). Verify the SHA256 published on blender.org. Add the MPFB add-on from extensions.blender.org for people.
  - Then follow the Blender section of `style-3d-explainer`: headless `blender -b -P shot.py`, Poly Haven CC0 assets logged one by one, a clip composited on the bottom track.

## 4. Review

- Run `npx hyperframes check` until it reports no errors (use the reels safe-zone option if this version has one).
- Snapshot the action beat of every shot into `edit/<slug>/snapshots/` and make one contact sheet.
- **Look at every frame:**
  - faces are not covered
  - props sit in hands
  - no character is cut by the frame edge
  - captions are readable
  - talking mouths move only on their owner's lines
  - 3D-X: the colour meaning is right
  - 2D-P: it reads with the sound off
  - the `scene-design` §4 checklist for every shot: place and time readable, 5+ depth layers, specific dressing, believable light and shadows, background life, no flat empty areas, location continuity
- Fix what's wrong. Show the user the contact sheet and the fix list, and wait for OK or notes.

## 5. Render and master

- Render to `edit/<slug>/render_v1.mp4`.
- Run `python3 scripts/media.py loudness edit/<slug>/render_v1.mp4`. If it isn't −14 LUFS ±1 with true peak ≤ −1 dBTP, run `python3 scripts/media.py master edit/<slug>/render_v1.mp4 --out Exports/<slug>_v<N>.mp4`. Otherwise copy the render to `Exports/`. Never overwrite an export; use the next free N.
- Check:
  - the voice starts on time
  - every SFX lands on its visible action
  - the music fades out over the last 1 s (where used)
  - there are no audio gaps or black frames

## 6. Save to the library (ask)

Offer to save each new set, recurring character and NEW prop to `Library/`, following `scene-design` §4: the module, the design sheet, a preview snapshot, and a tagged line in `Library/README.md`. Save only with a yes.

## 7. Caption (`caption.md`)

- the hook line
- 2–4 body lines
- one question or CTA in our own words
- 3–6 hashtags
- "Sources:" (from `facts.md`)
- any CC BY credits and music credits
- numbers as digits

## Report

- the export path and duration
- LUFS and true peak
- ElevenLabs characters used
- new assets added to the licence log
- anything not checked
