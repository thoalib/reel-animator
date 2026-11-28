---
name: reel-setup
description: Set up this folder to make animated Instagram reels — checks the system (macOS, Windows or Linux), installs the missing tools (Node, ffmpeg, yt-dlp, Python, gh, HyperFrames), vets and installs the third-party skills, copies Three.js, downloads the music and sound effects, sets up the ElevenLabs key and voices, and proves it all with a 3-second test render. Run with /reel-setup once per computer, or again any time to re-check.
argument-hint: "[check]  (check = report only, change nothing)"
---

# /reel-setup

You are setting up the reel-animator kit in this folder (the repo root = the project folder). If the user passed `check`, do PHASE 1 only.

## Ground rules

- Detect the system first (macOS / Windows / Linux + distro) and use only the matching commands. On Windows, run commands in Git Bash (Claude Code's shell); use PowerShell only for `winget`. Use relative forward-slash paths inside the project.
- **The user works only in the Claude Code desktop app and never types terminal commands.** You run every command yourself. Never ask them to open a terminal or paste a command.
- Prefer installs that need no password. If one needs `sudo` or an admin password: if you have a tool that runs a command in the app's Terminal panel (`run_in_terminal`), start it there so the user only types their computer password; otherwise use the official graphical installer (.pkg / .msi / .exe) and tell them which button to click. Windows UAC prompts are just "Yes" clicks.
- The app asks the user before you run commands: tell them to click **Allow** for the setup steps.
- Ask before every install, download or overwrite; group small items into one question.
- Never print, echo or log the ElevenLabs key or any part of it.
- **Blender is NOT installed here.** It's installed later by `/reel-video`, only when the user picks a Blender (photoreal 3D) reel and agrees.
- No AI-generated images, ever. Every asset added gets a licence-log line in `Assets/README.md`.

## PHASE 1: check (change nothing)

Print one table: `| # | Item | ✅/⚠️/❌ | Found | Fix |`
1. System: OS + version, CPU, RAM; free disk on this drive (`df -h .`). ❌ under 5 GB, ⚠️ under 10 GB.
2. Package manager (brew / winget / apt or dnf); node (18+); python (`python3`, or `py` on Windows); git; gh.
3. ffmpeg + ffprobe 5+ with the loudnorm, atempo, ebur128, showspectrumpic and drawtext filters (`ffmpeg -hide_banner -filters`).
4. yt-dlp.
5. HyperFrames plugin: its skills (`hyperframes:*`) appear in this session; `npx --yes hyperframes --version`; latest `npm view hyperframes version`.
6. Kit skills present in `.claude/skills/`: reel-setup, reel-study, reel-script, reel-video, reel-help, style-3d-explainer, style-2d-story, style-2d-parable, style-2d-list, style-footage, scene-design.
7. Third-party skills present in `.claude/skills/` (or `~/.claude/skills/`): threejs-* (13), javascript-animation, soundtrack, video-use.
8. Folders: Assets/{music,sfx,fonts,cast,broll,3d,lib}, References/, edit/, Exports/.
9. Fonts in Assets/fonts (shipped with the kit): Inter SemiBold/Bold/ExtraBold, Bebas Neue, Noto Sans Malayalam, and their OFL files.
10. Three.js: Assets/lib/three.module.js, REVISION 170.
11. Music and SFX: compare the files on disk with `Assets/music/manifest.json` and `Assets/sfx/manifest.json`: present, missing, and a licence-log line for each.
12. ElevenLabs: `.env` has `ELEVENLABS_API_KEY`. Check `.gitignore` has `.env`. Test with GET only (no characters used): `/v1/models`, `/v1/voices`, `/v1/user` on https://api.elevenlabs.io with header `xi-api-key`. Print only the status and the error `message`:
    - 200 = ✅
    - 401 `missing_permissions` = ⚠️ the key works; name the box to tick at elevenlabs.io → Developers → API keys
    - `invalid_api_key` = ❌
    If `/v1/user` works, show the characters used and the limit.
13. `Assets/voices.md` exists, with at least one voice.

Then give a one-line verdict and a numbered fix plan (command, download size, disk cost each). Wait for the user's yes.

## PHASE 2: install and build (each item after a yes)

**A. Tools**, only the missing ones:

| Tool | macOS | Windows (winget) | Ubuntu/Debian | Fedora |
|---|---|---|---|---|
| node LTS | `brew install node` | `winget install OpenJS.NodeJS.LTS` | NodeSource, or `sudo apt install nodejs npm` (must be 18+) | `sudo dnf install nodejs` |
| ffmpeg | `brew install ffmpeg` | `winget install Gyan.FFmpeg` | `sudo apt install ffmpeg` | `sudo dnf install ffmpeg` (RPM Fusion) |
| yt-dlp | `brew install yt-dlp` | `winget install yt-dlp.yt-dlp` | `pipx install yt-dlp` | `pipx install yt-dlp` |
| python 3 | `brew install python` | `winget install Python.Python.3.12` | `sudo apt install python3 pipx` | `sudo dnf install python3 pipx` |
| gh | `brew install gh` | `winget install GitHub.cli` | `sudo apt install gh` | `sudo dnf install gh` |

After winget installs, the user must start a new session in the app (same folder) so PATH updates; tell them, and say "then type /reel-setup". HyperFrames renders with its own headless Chrome; on Linux, install any shared libraries its check reports missing.

**B. HyperFrames plugin**, if missing. Install it yourself with the Claude Code CLI, after a yes:
```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```
- Find `claude` on PATH first. On macOS the desktop app also keeps it under `~/Library/Application Support/Claude/claude-code/<version>/`; on Windows under `%APPDATA%/Claude/claude-code/`. Use the newest version folder.
- If no `claude` command can be found, ask the user to add it from the app's plugin settings: add the marketplace `heygen-com/hyperframes`, then install **hyperframes**.
- Then tell the user: "Start a new session in this folder and type `/reel-setup` to finish."

**C. Folders:** create the missing folders from check 8.

**D. Third-party skills.** Vet each one with the VETTING RULES below, then copy only its skill folders (the ones that contain `SKILL.md`) into `.claude/skills/`, and log each in the "Installed skills" table of `Assets/README.md`:
- github.com/CloudAI-X/threejs-skills: 13 threejs-* skills, MIT, kit tested at commit 0e18186
- github.com/iart-ai/javascript-animation-skills: javascript-animation + soundtrack, MIT, tested at 060f746
- github.com/browser-use/video-use: needed for footage reels and for transcribing in /reel-study; follow its install.md

**E. Three.js r170:** in a scratch folder run `npm pack three@0.170.0`, extract it, and copy `package/build/three.module.js` to `Assets/lib/`. Log it (MIT).

**F. Sound effects:**
- Copy the 19 basic SFX bundled with the HyperFrames plugin into `Assets/sfx/`. Find them with `find ~/.claude/plugins -path "*media-use/audio/assets/sfx/*.mp3"` (Windows: `%USERPROFILE%/.claude/plugins`). Log them as "Pixabay Content License, via HyperFrames bundled pack".
- Then work through the SFX rows of `Assets/download-list.md`, ONE page at a time (Pixabay rate-limits):
  - Confirm the page shows the Pixabay Content License and "not Content ID registered".
  - Download the file if there's a direct link; otherwise ask the user to click Download and drop it in `Assets/sfx/`.
  - Save it under the kit's file name and log it.
  - If a page is gone, propose a replacement with the same mood that passes the same checks, and update the manifest.

**G. Music:** do the same for the music rows (about 12 tracks, roughly 40 MB). Ask before starting, because it takes a while.

**H. ElevenLabs:**
- If `.env` is missing, create it with `ELEVENLABS_API_KEY=`. Then open it in the system text editor for the user (macOS `open -e .env`, Windows `notepad .env`, Linux `xdg-open .env`) and ask them to paste their key after the `=`, save, close it and say "done". Never ask for the key in the chat, and never read it back.
- Explain how to get the key: elevenlabs.io → Developers → API keys → create, ticking Text to Speech, plus Models, Voices and User read.
- The free plan is about 10k characters a month, enough for roughly 8–10 reels. Its terms have needed attribution and have not allowed commercial use; tell the user to check the current terms before monetising.

**I. Voices:** walk the user through the casting guide in `Assets/voices.md` and start their roster: at least one narrator voice per language they'll use, and, if they plan character stories, 2–3 contrasting character voices (for example a young voice, an older voice, a deep voice).
- English: `eleven_v3`, voice `pNInz6obpgDQGcFmaJgB` (ElevenLabs premade), stability 0.5.
- Any other language the user wants: `eleven_v3` with `language_code` (e.g. `ml` for Malayalam; never `eleven_multilingual_v2` for Malayalam).
- Help them pick a voice: list voices if voices_read works, or they paste an ID from the Voice Library.
- Offer a 1-sentence test (about 60 characters) only after a yes.

## PHASE 3: prove it works

Ask first; this uses about 300 MB temporarily and no ElevenLabs characters.
- Copy `templates/hf-base/` to `edit/_setup-test/hf/`, then copy into its `assets/`: `Assets/lib/three.module.js` → `assets/lib/`, `Assets/cast/cast.js`, the Inter and Noto fonts → `assets/fonts/`, and `Assets/sfx/pop.mp3`.
- Run `npx --yes hyperframes check` there. Take one snapshot and look at it: the character, the 3D cube, the English and Malayalam captions.
- Render to `edit/_setup-test/test.mp4`, then run `python3 scripts/media.py loudness edit/_setup-test/test.mp4`.
- Report pass or fail. Offer to delete `edit/_setup-test/` to get the space back.

## Vetting rules (for any new skill, plugin or repo)

1. Run `gh repo view owner/name --json stargazerCount,licenseInfo,pushedAt`. Accept only MIT, Apache-2.0, BSD or CC0. Note the stars and the last push date.
2. Run `git clone --depth 1` into a scratch folder outside the project. Never run its install scripts, hooks or package scripts while vetting.
3. Grep it for:
   - network calls: curl, wget, `fetch(`, axios, `requests.`, urllib, http(s) endpoints
   - shell execution: child_process, `exec(`, `spawn(`, subprocess, `os.system`, `eval(`
   - secret handling: API_KEY, token, .env, ~/.ssh, keychain, credentials

   Explain every hit.
4. Report what it does, what the grep found, and a verdict. Install only after the user says yes. Log the repo, commit and licence.

## Final report

Show:
- the updated table
- what was installed, with sizes
- what's still ⚠️ or ❌
- free disk
- "Ready for: 2D cartoon / 3D explainer (Three.js) / footage". Note that Blender is installed on demand by /reel-video.

End with: "Next: `/reel-help` to see the styles, or `/reel-script` to start a reel."
