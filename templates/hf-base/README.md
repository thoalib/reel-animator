# hf-base: starter HyperFrames project

A 3-second 1080x1920 test: a cast.js character waves on a code-drawn background, a Three.js cube spins, one English and one Malayalam caption, one pop sound. `/reel-setup` uses it as the smoke test; `/reel-video` copies it to start every reel.

Before `check` or `render`, copy into `assets/`:
- `Assets/lib/three.module.js` → `assets/lib/three.module.js`
- `Assets/cast/cast.js` → `assets/cast.js`
- `Assets/fonts/Inter-SemiBold.otf` and `Assets/fonts/NotoSansMalayalam-Variable.ttf` → `assets/fonts/`
- `Assets/sfx/pop.mp3` → `assets/pop.mp3`

Rules every composition follows: everything is drawn from the seek time (`hf-seek` event), never from wall-clock time or `Math.random()`; the build-ready promise waits for fonts and shader compilation. Pin the HyperFrames version in `package.json` (update it with the hyperframes CLI's upgrade command).
