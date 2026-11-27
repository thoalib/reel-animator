# Assets library

Reusable, licence-safe material for every reel. Check here before downloading anything new. Music and SFX to download: `download-list.md`.
Every file added must get a line in the licence log below. No log line = don't use it.

| Folder | What goes in it |
|---|---|
| `sfx/` | Sound effects. `sfx/manifest.json` says what each one is for. |
| `music/` | Background music beds by mood. `music/manifest.json` gives mood and which sub-style each suits. |
| `fonts/` | Inter (captions), Bebas Neue (titles), Noto Sans Malayalam (Malayalam text). |
| `cast/` | `cast.js`, the 2D cartoon cast drawn in code. |
| `lib/` | `three.module.js` (Three.js r170), copied in by `/reel-setup`. |
| `broll/` | Your own footage, kept for reuse. |
| `3d/` | CC0 models, textures and HDRIs (Blender path only). |

## Allowed licences

- OK: CC0 / public domain, Pixabay Content License, CC BY (credit goes in the Instagram caption), SIL Open Font License (fonts), your own footage.
- Never: NonCommercial (NC), ShareAlike (SA), NoDerivatives (ND), "free for personal use", ripped film / anime / TV clips, trending tracks downloaded from Instagram or YouTube.
- Never AI-generated images.

## Licence log

| File | Source (title, author, URL) | Licence | Credit needed? | Added |
|---|---|---|---|---|
| `fonts/Inter-*.otf` | github.com/rsms/inter (shipped with the kit) | SIL OFL 1.1 (`fonts/OFL-Inter.txt`) | No | kit |
| `fonts/BebasNeue-Regular.ttf` | github.com/google/fonts ofl/bebasneue (shipped with the kit) | SIL OFL 1.1 (`fonts/OFL-BebasNeue.txt`) | No | kit |
| `fonts/NotoSansMalayalam-Variable.ttf` | github.com/google/fonts ofl/notosansmalayalam (shipped with the kit) | SIL OFL 1.1 (`fonts/OFL-NotoSansMalayalam.txt`) | No | kit |
| `cast/cast.js`, `cast/cast_sheet.png` | reel-animator kit, drawn in code | MIT | No | kit |

## Installed skills (vetted)

| Skill | Source | Commit | Licence |
|---|---|---|---|
