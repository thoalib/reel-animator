# Voices: casting guide and roster

All voices come from ElevenLabs with the model `eleven_v3`. `/reel-script` casts the voices for each reel from this roster, and `/reel-video` generates them.

## Which voice to use

| Reel has… | Use | Tips |
|---|---|---|
| **A single voice-over** (3D explainers, narrated stories, lists) | **1 narrator voice** for the whole reel | Pick by tone: calm and clear for explainers, energetic for stories, upbeat for lists. Keep the same narrator across a series. |
| **Narrator + characters** | **1 narrator + 1 voice per speaking character** | Contrast gender, age and pitch so viewers can tell them apart. Match the character: a kid sounds young, a grandfather older, a boss firm. |
| **Dialogue only** | **1 voice per speaking character** | Never the same voice for two characters in one scene. 3–4 voices per reel at most. |
| **Wordless (2D-P)** | **No voice** | Laughs, gasps and footsteps come from `Assets/sfx`. |
| **Your own footage (FT)** | **Your own voice** | No ElevenLabs needed. |

## How to find a voice

1. On elevenlabs.io, open **Voices**. Filter by **language**, **gender**, **age** and **use case** (narration, conversational, characters).
2. Play a few. Pick one that sounds natural **in your reel's language**.
3. Copy its **Voice ID**, then add a row below. Default (premade) voices always work. Voice Library voices may need adding to *My Voices* first, and plans limit how many you can add, so check your plan.
4. Before a full reel, `/reel-video` tests one short line (about 60 characters) with any new voice.

Settings: stability `0.5` by default. Use `0.6` for a calm narrator and `0.3–0.4` for lively characters. For Malayalam, use `language_code: "ml"` (never `eleven_multilingual_v2`). Non-English narration is usually sped up 1.2x.

## Roster

| Name / role | Language | Voice ID | Gender, age | Tone | Use for | Stability |
|---|---|---|---|---|---|---|
| English narrator | English | `pNInz6obpgDQGcFmaJgB` | male, adult | clear, steady | explainers, stories | 0.5 |
| Malayalam narrator | Malayalam (`ml`) | *(pick one)* | | | explainers | 0.5 |
