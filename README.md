# reel-animator

Make short animated Instagram reels with [Claude Code](https://claude.com/claude-code). Everything is **drawn in code**: 3D worlds, x-ray machines, cartoon characters, captions and sound design. No camera, no stock footage, no AI images.

You download this kit into a folder, run 4 commands, and approve the plan at each step:

```
/reel-setup  →  /reel-study <URL> (optional)  →  /reel-script  →  /reel-video
```


## What you can make

| Family | Style | Code | What it looks like | Length | Voice |
|---|---|---|---|---|---|
| **3D explainer** | X-ray cutaway | `3D-X` | A myth busted by looking inside a machine, the body or a device. Ghost-glass parts light up as power flows. | 40–60 s | narrator |
| | 3D world / story | `3D-W` | A process across places in a low-poly world, with drone and chase cameras | 40–60 s | narrator |
| | 3D data / money | `3D-D` | Sizes, prices and growth as stacks and bars that grow on the spoken number | 30–50 s | narrator |
| **2D cartoon** | Story | `2D-S` | A true story acted out by a cartoon cast on 3D sets, with one-word captions. Narrator, character dialogue, or both. | 45–60 s | narrator and/or characters |
| | Wordless parable | `2D-P` | A moral told by two characters with no words: setup, reversal, a kind choice | 12–20 s | none |
| | List / showcase | `2D-L` | "N types of X": a numbered list, one card per item, a "which one?" ending | 15–25 s | item names |
| **Footage** | Talking head | `FT` | Your own video, with keyword titles, cartoon cutaways and a warm grade | 45–90 s | yours |

The voice can be in any language ElevenLabs `eleven_v3` speaks (tested: English, Malayalam). Captions are in English or in the voice language.

**Voices:** one narrator voice for a single voice-over, and one distinct voice per speaking character. `/reel-script` casts them and asks you to pick any missing voice; see the casting guide in [Assets/voices.md](Assets/voices.md).

You can add your own styles: `/reel-study <URL>` studies a reel you like and turns its style into a new skill.

## Commands

| Command | Does | Time |
|---|---|---|
| `/reel-setup` | Checks your system (macOS, Windows or Linux) and installs the missing tools. It vets and installs the third-party skills, downloads the music and SFX, sets up your ElevenLabs key and voices, and runs a test render. | 45–90 min, once |
| `/reel-study <URL>` | Downloads a reel privately, finds its cuts, makes frame sheets, transcribes it, and measures its loudness and spectrum. It breaks the reel into beats, look, captions and sound, then maps it to a style or writes a new one. | 20–40 min |
| `/reel-script` | Asks for the topic, style, language, length and an optional reference. Writes the checked facts, the cast (characters, sets, props), the script, and a scene-by-scene shot list. **Stops for your approval.** | 20–40 min |
| `/reel-video edit/<folder>` | Builds the approved script: voice and word timings, animation, a snapshot review, the render, mastering to −14 LUFS, and a caption draft with sources. | 1–3 h |
| `/reel-help [idea]` | Explains the styles, which one fits your idea, and the next step. | 1 min |

## Getting started

Everything is done by typing prompts in the **Claude Code desktop app**. You never use a terminal: Claude runs the commands, and you click **Allow** when it asks.

1. Install the [Claude desktop app](https://claude.com/download), sign in, and open the **Code** tab. On Windows, also install [Git for Windows](https://git-scm.com/download/win) (a normal installer).
2. Make an empty folder (e.g. `Reels`), and start a new Code session with that folder selected.
3. Paste this prompt. It downloads the kit straight into the folder (not a subfolder) and starts the setup:
   ```text
   Download the reel-animator kit from https://github.com/thoalib/reel-animator into THIS folder (directly here, not into a subfolder).
   If the folder is empty: git clone https://github.com/thoalib/reel-animator.git .  Otherwise: git init, git remote add origin https://github.com/thoalib/reel-animator.git, git fetch origin, git checkout -t origin/main (stop and tell me if any file would be overwritten).
   If git isn't installed, download https://github.com/thoalib/reel-animator/archive/refs/heads/main.zip and move the contents of its reel-animator-main folder (including the hidden .claude folder) here.
   Then read .claude/skills/reel-setup/SKILL.md and run it.
   ```
4. After that, type `/` in the message box to see the commands.

## What it costs

| Item | Cost / limit |
|---|---|
| Claude Code | Your Claude plan. `/reel-video` is the heaviest step: one long session per reel. |
| HyperFrames, Three.js, ffmpeg, yt-dlp, the fonts and the skills | Free and open source |
| ElevenLabs voice | The free plan is about **10,000 characters a month**. A 45–60 s reel uses 800–1,200, so that's **roughly 8–10 reels a month**. Check the current terms: the free plan has needed attribution and has not allowed commercial use. |
| Music and sound effects | Free: Pixabay tracks marked *not Content ID registered*, plus the pack bundled with HyperFrames |
| Disk | About 3 GB for tools. Keep **5 GB free** while working. The optional Blender path (photoreal 3D) needs **30–50 GB**, and is installed only when you ask for it in `/reel-video`. |
| Computer | macOS 13+, Windows 10/11 or Linux (Ubuntu/Debian, Fedora), 8 GB RAM or more |

## Rules the kit follows

1. **No AI-generated images, anywhere.**
2. **Licence log:** every music track, sound, font, model or clip gets a line in `Assets/README.md`. Only CC0, Pixabay Content License, CC BY (with credit), SIL OFL, or your own footage.
3. **Original stories only.** Reference reels teach style; never copy their topic, script, characters or art.
4. **Facts are checked** with 2 sources, and the sources go in your caption.
5. **Professional, detailed scenes.** Every background is designed from the story: its place, era, people, light, weather and background life. Never flat colour.
6. **One accent colour per video**, and **digits for numbers** in captions.
7. **Nothing is animated before you approve the script.**
8. **Nothing is installed without your yes**, and new skills or repos are vetted first.

## What's in the repo

```
.claude/skills/     reel-setup, reel-study, reel-script, reel-video, reel-help   (the commands)
                    style-3d-explainer, style-2d-story, style-2d-parable,
                    style-2d-list, style-footage                                (the style rulebooks)
                    scene-design                                                (art direction: detailed, story-driven scenes)
Assets/             fonts (shipped), cast/ (cast.js: 7 cartoon characters + props drawn in code),
                    music/ and sfx/ manifests, download-list.md, licence log, voices.md
templates/hf-base/  starter HyperFrames project (canvas + Three.js + cast + captions + audio)
scripts/            tts.py (ElevenLabs voice + word timings), media.py (cuts, contact sheets,
                    loudness, spectrum, silence, mastering)
CLAUDE.md           the rules Claude follows in this folder
Library/            your saved sets, characters and props (private, git-ignored)
```

**No ready-made sets.** Every set, character and prop is designed from your script. When you make one you like, `/reel-video` offers to save it to your private `Library/` so later reels can reuse it.

Not in the repo (fetched by `/reel-setup`): the music and sound-effect files (their licences don't allow redistribution), Three.js, and the third-party skills (threejs-skills, javascript-animation-skills, video-use). Your own work (`edit/`, `Exports/`, `References/`, `Library/`, `.env`) is git-ignored, so `git pull` updates the kit safely.

## Style references

The built-in styles were learned from these public reels. Study them for rhythm and look only:
- `3D-X`: Ayyology, https://www.instagram.com/reel/DgNGncYKno8/
- `2D-L`: Tonistelk, https://www.instagram.com/reel/DgKRNgPSUid/
- `2D-P`: V-Visuals, https://www.instagram.com/reel/Dfx4OGVN7Hy/
- `2D-S`: Ricks Clips, https://www.instagram.com/reel/DfMFp6IKWYJ/

## Credits

Built on [HyperFrames](https://github.com/heygen-com/hyperframes), [Three.js](https://threejs.org), [threejs-skills](https://github.com/CloudAI-X/threejs-skills), [javascript-animation-skills](https://github.com/iart-ai/javascript-animation-skills), [video-use](https://github.com/browser-use/video-use), [ElevenLabs](https://elevenlabs.io), and the fonts Inter, Bebas Neue and Noto Sans Malayalam (SIL OFL).

Licence: MIT (code and skills). The fonts keep their OFL licences.
