---
name: reel-help
description: Explain the reel-animator kit — the styles you can make (3D explainer, 2D cartoon story / parable / list, footage), which style fits an idea, the commands in order, costs and limits, and what to run next based on this folder's state. Run with /reel-help [an idea].
argument-hint: "[your idea, optional]"
---

# /reel-help

1. Read `README.md` and check the state of this folder:
   - Is setup done? (Assets/lib/three.module.js, the music and SFX, `.env`)
   - Which `edit/` folders exist, and is each approved or exported?
   - Which `style-*` skills exist, including any added by /reel-study?
   - What's saved in `Library/README.md` (sets, characters and props from earlier reels)?
2. Show the styles as a short table: code, what it looks like, length, voice.
3. If the user gave an idea, recommend one style in one line (why), plus a second choice.
4. Show the commands in order, marking the ones already done:
   `/reel-setup` → (optional) `/reel-study <URL>` → `/reel-script` → `/reel-video edit/<folder>`
5. Limits:
   - ElevenLabs free plan: about 10k characters a month, roughly 8–10 reels.
   - Keep 5 GB of disk free.
   - Blender (photoreal 3D) is optional; it's installed by /reel-video only on request and needs 30–50 GB.
6. End with the single next command to run.
