---
name: style-3d-explainer
description: Style rulebook for 3D explainer reels (30–60 s) built with Three.js in HyperFrames, with optional Blender for photoreal shots. Sub-styles 3D-X x-ray cutaway (how a machine/body/device works inside, myth-busting), 3D-W world/story (a process across places), 3D-D data/money (sizes, prices, growth). Loaded by /reel-script and /reel-video; use directly when someone asks for a 3D explainer, x-ray, myth-buster or 3D data reel.
---

# Style: 3D explainer (`3D-X`, `3D-W`, `3D-D`)

Vertical 1080x1920, 30 fps, 30–60 s. An everyday question, a myth busted or a number made visible, shown inside a moving 3D world.
Learned from the style of https://www.instagram.com/reel/DgNGncYKno8/ (Ayyology). **Style only:** never reuse its topic, script, characters, signage or scenes.

**Scenes:** every set and background follows the `scene-design` skill: detailed, story-driven worlds, never flat colour backgrounds.

## 1. Beat shapes

**3D-X x-ray cutaway** (~2.7 words/s; 45 s ≈ 115–120 words)
```
HOOK      : an everyday habit + a named local place            (≤ 3 s)
MYTH      : "If you do it to [believed benefit], you're wrong."
WHY       : what really happens, shown inside the machine
PIVOT     : "And if you [do the right thing]?"                 (2–3 words)
FACT      : surprising truth + "because" + mechanism
ONE MORE  : a second, higher-stakes reason
CALLBACK  : a local joke tied to the hook's place
```
**3D-W world / story:** HOOK (where it ends up) → START (where it begins) → 3–4 STOPS along the way → SURPRISE (the step nobody knows) → PAYOFF (back to the viewer's life).
**3D-D data / money:** HOOK NUMBER → EVERYDAY SCALE (something the viewer knows) → BIGGER → BIGGEST → SO WHAT (what it means for the viewer).

Casual spoken language; keep technical words in English if the narration language is not English. Every claim checked (`facts.md`), hedged where needed ("most cars"). One shot per line.

## 2. Voice

Narrator voice-over (ElevenLabs `eleven_v3`, see `/reel-video`). Non-English narrations are usually sped up 1.2x to reach ~2.7 words/s. Characters rarely speak; if they do, use short lines and a second voice.

## 3. Look

- A new shot every 2–2.5 s. Mix world shots (road, vehicle, people, landmarks) with close-ups or cutaways.
- Camera always moving: drone top-down, chase, macro push-in, over-the-shoulder, orbit (slow). Ease every move; no linear motion.
- **3D-X x-ray material:** a fresnel "ghost" shader (cyan edges, near-transparent faces) that can fill to a lit solid. **Colour meaning, always:** cyan ghost = idle part, beige `#f2d3a0` = power flowing, coral `#f0705a` = fuel burning or heat. The colour travels along the chain of parts on the word that names it.
- **3D-W world:** low-poly world from primitives (roads, houses, trees, boats, river ribbons), one lighting family, fog for depth. People can be 2D cast cards (`Assets/cast/cast.js` drawn to a CanvasTexture on a plane facing the camera).
- **3D-D data:** `InstancedMesh` coins / notes / blocks, bars that grow on the number word, one scale object for comparison (a person, a bus, a tree). Counter in HTML over the canvas, digits only.
- Accent colour: one per video, used for the key highlight only.

## 4. Captions

English, 1–4 words per chunk, Inter SemiBold 58 px white with soft shadow, centred at top ≈ 1150 px, changing on every phrase (soft 0.14 s rise-in). Captions in the narration language only if the user asks (Noto Sans Malayalam is in `Assets/fonts` for Malayalam; add other scripts' Noto fonts as needed and log them).

## 5. Sound

No music by default (`curious-*` very low if asked). Sound effects only on visible actions (spray hiss, clunk, sizzle, horn, page flip); synthesised ffmpeg sounds are fine for hisses and clunks. Final mix −14 LUFS, true peak ≤ −1 dBTP.

## 6. Build notes (Three.js in HyperFrames)

- One full-frame `<canvas>` clip. A `THREE.WebGLRenderer({ preserveDrawingBuffer: true })` renders to an off-screen canvas; each frame is drawn from the HyperFrames seek time (deterministic; seeded noise, never `Math.random()` per frame), then composited onto the visible canvas.
- `import * as THREE from "./assets/lib/three.module.js"` (vendored r170; no CDN for three).
- Useful skills: threejs-fundamentals, -geometry, -materials, -lighting, -shaders (x-ray), -animation, -postprocessing (sparingly), -performance.

## 7. Blender path (only when the user chooses photoreal and agrees to install)

Blender needs 30–50 GB free disk. `/reel-video` asks before installing it; `/reel-setup` never installs it.
- Each shot is a headless Python script: `blender -b -P edit/<slug>/blender/shot03.py -- --out edit/<slug>/blender/out/shot03_` (no GUI work, so shots re-render from scripts).
- Assets: Poly Haven CC0 (HDRIs, textures, models) via api.polyhaven.com, one at a time, 1k–2k resolution, saved in `Assets/3d/`, each logged in `Assets/README.md`. People: MPFB add-on (MakeHuman, CC0 output).
- EEVEE for speed, Cycles for hero shots; 1080x1920, 30 fps, PNG sequence → ffmpeg clip with motion blur and DOF; delete PNGs after encoding.
- Composite in HyperFrames: Blender clip on the bottom track; captions, x-ray overlays and sound stay in HyperFrames.

## 8. Check

`npx hyperframes check`; snapshot every colour-change beat and confirm the colour meaning reads; every number on screen is in digits; render; −14 LUFS.
