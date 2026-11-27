# Cartoon cast library (2D cartoon family)

`cast.js` draws our reusable 2D cartoon people and props on a canvas. No images, no AI. See `cast_sheet.png` for the whole cast.

- **People:** `CAST.hero`, `chettan` (shirt + mundu), `chechi` (saree), `appooppan` (grandfather), `kid`, `boss`, `friend`. Override any outfit field: `{ ...CAST.chettan, outfit: { ...CAST.chettan.outfit, shirt: "#e76f51" } }`.
- **Expressions:** `eyes` open / wide / happy / closed / sad / angry / side × `mouth` smile / grin / open / o / frown / flat / talk-a / talk-o, plus `brow`.
- **Motion:** `walkPose(t)` for walking, `jump`, `armL/armR` + `elbowL/elbowR`, `look`, `lean`. `talkMouth(t, words)` flaps the mouth during spoken words (ElevenLabs word timings).
- **Anchors:** `person()` returns `hL`, `hR`, `head`, `mouth`, `chest`, `feet`, so props and bubbles attach to the body. `arcPath(p, q, k)` throws a prop between hands.
- **Props:** `prop(ctx, kind, x, y, scale, rot, opt)`: chai, phone, rupee, coin, bag, keys, bulb, box, calendar, umbrella, cup, paperclip, pen, knob, stove, car, house, arrow-up, arrow-down, question, exclaim.
- **Speech bubbles:** `bubble(ctx, x, y, text, { font })`. For Malayalam, load `Assets/fonts/NotoSansMalayalam-Variable.ttf` with `@font-face` and pass that font.

Use: copy `cast.js` into a HyperFrames project's `assets/`, then `import { person, prop, CAST } from "./assets/cast.js"` in a `<script type="module">`. Draw everything from `hf-seek` time.
See `cast_sheet.png` for every character, expression and prop.
- **Pose tips:** wave = `armR: 1.6 + 0.25*sin(t*9), elbowR: 0.9` (mirror with armL/elbowL). Angles above ~2.3 rad put the hand behind the head.
