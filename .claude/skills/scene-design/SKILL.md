---
name: scene-design
description: Art-direction rulebook for professional, richly detailed scenes in every reel — turns the script's story elements into specific locations, backgrounds, set dressing, props, lighting, weather and background life, built in Three.js or painted 2D canvas. No flat colour backgrounds. Used by /reel-script (scene design sheet) and /reel-video (build and review); use directly when a scene looks empty, flat or generic.
---

# Scene design: detailed, story-driven worlds

**The bar:** every frame should look like a still from a professional animated short. The viewer should know *where* and *when* they are, and *what kind of place* it is, before a word is spoken.

A flat colour or a plain gradient is never a background. The one exception is a deliberate full-screen gag insert (an object on a clean backdrop), and that backdrop still gets a vignette, a soft shadow and texture.

## 1. From story to scene (do this in /reel-script)

For every location in the script, read the story and pull out:
- **Where:** country / region, city or village, indoor or outdoor, what kind of building.
- **When:** era (today, the 1990s, 1800s), season, time of day, weather.
- **Who lives or works here:** this decides the clutter, wear and personal objects.
- **Mood of the beat:** tense, cosy, chaotic, triumphant. This decides the light and colour.
- **Story props that must be visible:** the objects the plot depends on, placed where the camera will see them.

Then write a **scene design sheet** entry per location (in `cast.md`, "Sets"):

```
SET: <name>                          used in shots: 3, 4, 9
Context: <where / when / who / mood, one line>
Layers (back → front):
  sky / far      : ...
  mid background : ...
  set walls/floor: ...
  set dressing   : (8+ specific objects) ...
  story props    : ...
  foreground     : (1–2 framing elements) ...
Light: key direction + colour, fill, time of day, shadows
Atmosphere: fog / dust / rain / steam / light rays / particles
Background life: (moving things) fan, clouds, passers-by, birds, traffic, flicker
Palette: 4–6 hex values + the accent colour
Variants: how it changes across the story (night version, after the flood, crowded)
```

**Minimums per set:** 5 depth layers, 8 or more specific dressing objects, 1 or more background-life element, a lighting plan, and 1 atmosphere effect where it fits.
- Specific, not generic: write "steel tiffin carriers stacked on a wooden shelf, a calendar from a local jeweller, a tube light with a dead moth", not "kitchen items".
- Real places: if the story names a real place or era, look up reference photos (for understanding only, never traced or copied) and note 3 true-to-place details: architecture, signage style (no real brand logos), vehicles, plants, clothing.
- Continuity: the same set looks the same every time it appears, unless the story changes it (that's what Variants is for).

## 2. Building detailed sets

**Three.js sets (3D families and the 2D-S sets)**
- Build from primitives grouped into reusable functions: `makeShelf()`, `makeWindow(view)`, `makeCoconutTree()`, `makeStreetLamp()`, `makeShopFront(sign)`, `makeCar(colour)`, `makeFan()`. Vary them with seeded random scale, rotation and colour so repeats don't look cloned.
- **Materials:** no flat `MeshBasicMaterial` walls. Use `MeshStandardMaterial` with procedural `CanvasTexture`s: wood grain, tiles with grout, plaster with stains, brick, asphalt with cracks and lane paint, fabric patterns, rust. Add a little roughness variation and a dirt or ambient-occlusion layer near the floor.
- **Light:** a key light (sun or practical lamp) with soft shadows, a hemisphere fill, and 1 or 2 practical lights (a window glow, a bulb, a TV). Use fog for depth. Use ACES tone mapping, warm against cool contrast, and light rays or bloom only where a source exists.
- **Depth:** put objects in front of the subject (a plant, a door frame, a shelf edge), so the camera looks *into* the place. Use a shallow depth-of-field feel by blurring the far layer slightly when a character is in close-up.
- **Windows show the outside world:** a painted or 3D exterior that matches the story's place and time.
- **Background life:** a ceiling fan turning, curtains swaying, steam from a cup, clouds drifting, a distant vehicle passing, flickering light, birds. Make it subtle, slow and seeded.

**Painted 2D sets (2D-P, 2D-L and inserts), drawn on canvas**
- Use layered parallax: sky gradient + clouds, far silhouettes (hills, skyline), mid scenery (houses, trees, boats), the ground plane with texture, and foreground elements (grass, rocks, a railing).
- Add texture everywhere: paper grain, brush-stroke noise, hatching in the shadows, edge darkening. Draw the line work in the cast.js style (dark ink, slightly rounded) so characters and world match.
- Add time-of-day light: a coloured light wash over the scene, long shadows at morning and evening, lit windows at night, a moon or sun glow.
- Weather and particles: rain streaks + splashes + puddle ripples, dust motes in light shafts, falling leaves, fireflies. Seed them all; never use `Math.random()` per frame.

**Characters in the world**
- **Characters as cards inside the 3D set (recommended).** Draw each cast.js character onto its own off-screen canvas (e.g. 800x1300 px, 500 px per metre, feet at the bottom centre), and use it as a `CanvasTexture` on a plane in the Three.js scene, with `alphaTest` and `transparent`. Place the plane at the character's floor position and turn it to face the camera every frame (`rotation.y = atan2(cam.x - x, cam.z - z)`). Set `needsUpdate = true` after redrawing.
  - Depth then sorts itself: counters hide legs, people in front of the counter stay in front, and fog applies.
  - Props, pour streams and steam that belong to the character are drawn on the same card.
  - Tint the material colour for the environment (warm `#ffe6c8` indoors, cooler outdoors).
  - Add a ground shadow as a separate soft radial-gradient plane on the floor.
- Only overlays that sit in front of everything (rain, drips, lightning flash, vignette) are drawn in 2D after the 3D render.
- Ground them: a contact shadow under the feet, light from the same side as the set's key light, and a slight colour tint from the environment (warm interior, blue night).
- Scale: people match the doors, furniture and vehicles around them.
- Extras: background people (simplified cast.js figures, dimmer and smaller) make public places feel alive: a market, a bus stop, an office.

## 3. Shot composition

- Use the rule of thirds for the subject. Leave the caption zone clear (see the style's caption position). Keep the top 220 px and bottom 380 px free of key detail.
- Vary the shot types across the reel: establishing wide (shows the whole set), medium, close-up, insert. The establishing shot of each new location holds ≥ 1.5 s so the place reads.
- Lead the eye: light, contrast and the accent colour sit on the story point, and the background is a little darker and less saturated than the subject.
- Every shot moves a little (a push-in, parallax drift, or background life), so there are no dead frames.

## 4. Your library: save and reuse

No sets ship with the kit. Every set is designed from the script. What a student builds can be saved to their own `Library/` folder (git-ignored, private to them) and reused in later reels:
```
Library/
  sets/<set-name>/        set.js (exports build(scene, THREE, opts) + any textures code), sheet.md (the scene design sheet), preview.png, variants
  characters/<name>/      character.json (cast.js base + outfit overrides + signature poses), preview.png
  props/<name>/           prop.js (a draw function in cast.js style, or a Three.js builder), preview.png
```
- **Saving:** at the end of /reel-video, offer to save each new set, recurring character and NEW prop. Save only with a yes. Write a short line in `Library/README.md` (name, what it is, the reel it came from, tags like "kerala, interior, night, rain").
- **Reusing:** /reel-script searches `Library/README.md` tags before designing a location. A saved set is a starting point, not a shortcut: re-dress it for the new story (new props, time of day, weather, variant) and still write a full design sheet.

## 5. Review checklist (in /reel-video, on the contact sheet)

For every shot, answer yes / no:
1. Can you tell where and when this is with the sound off?
2. Are there 5+ depth layers, with foreground framing where it fits?
3. Is the set dressed with specific objects that fit this story's place, era and people?
4. Are the story props visible and readable?
5. Is the light coming from a believable source, with shadows under characters?
6. Is something alive in the background (subtle motion)?
7. Is any area a flat, empty colour? (Fix it with texture, objects or light.)
8. Does the same location look consistent across its shots?
9. Is it clear of AI images, real brand logos and copied artwork?

Fix every "no" before the final render, and list the fixes in the review report.
