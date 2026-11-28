# reel-animator

This folder is a reel-animator project: short animated vertical reels (1080x1920, 30 fps) drawn in code with HyperFrames, Three.js and a 2D cartoon cast, plus talking-head edits.

## Commands (skills in .claude/skills/)

- `/reel-help`: the styles, which one fits an idea, and what to run next
- `/reel-setup`: install and check everything (once per computer; Blender is NOT installed here)
- `/reel-study <URL>`: learn the style of a reference reel
- `/reel-script`: facts + script + cast + scene-by-scene shot list, ending in approval
- `/reel-video edit/<folder>`: voice, animation, review, render, master, caption

Style rulebooks: `style-3d-explainer` (3D-X / 3D-W / 3D-D), `style-2d-story` (2D-S), `style-2d-parable` (2D-P), `style-2d-list` (2D-L), `style-footage` (FT), plus any `style-*` added by /reel-study. `scene-design` is the art-direction rulebook that all of them use.

## Rules (always)

1. **No AI-generated images, anywhere.** Draw in code, render in 3D, or use the user's own footage.
2. **Licence log:** every asset added gets a line in `Assets/README.md` before use. Allowed: CC0, Pixabay Content License (not Content ID registered), CC BY with credit, SIL OFL, own footage. Never NC / SA / ND / "personal use" / ripped clips.
3. **Original stories only.** Reference reels teach style; never copy their topic, script, characters, art, layout or CTA wording.
4. **Facts are checked** with 2 sources and the sources go in the caption.
5. **One accent colour per video.**
6. **Digits for numbers** in captions.
7. **No animation before the script is approved** (`APPROVED` as the first line of `script.md` and `shotlist.md`).
8. **ElevenLabs:** generate once per approved script (the free plan is ~10k characters a month). Never print the key from `.env`.
9. **Vet before installing** any new skill, plugin or repo (licence, stars, last push, read the code); install only after the user says yes.
10. **Professional, detailed scenes:** every background is built from the story's own place, era, people and events, with depth layers, set dressing, light, atmosphere and background life (`scene-design` skill). Never flat colour or generic sets. No sets ship with the kit: design them from each script; save good ones to `Library/` to reuse.
11. **Desktop app, prompts only:** the user works in the Claude Code desktop app and never types terminal commands. Run every command yourself; open files and folders for them when they need to look (e.g. `open` / `explorer` / `xdg-open`). If a step needs a password, use the app's Terminal panel or a graphical installer (see /reel-setup).
12. Blender is installed only from /reel-video, when the user wants photoreal 3D and agrees (it needs 30–50 GB).

## Layout

`Assets/` (shared library) · `Library/` (your saved sets, characters and props; private) · `templates/hf-base/` (starter HyperFrames project) · `scripts/` (tts.py, media.py) · `References/` (studied reels, private) · `edit/<date>-<slug>/` (one folder per reel) · `Exports/` (finished reels).
`edit/`, `Exports/`, `References/`, `Library/`, `.env`, the music and the SFX are git-ignored, so `git pull` updates the kit without touching your work.
