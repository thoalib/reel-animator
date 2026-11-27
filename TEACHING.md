# Teaching guide: making animated reels with Claude

A lesson-by-lesson order for teaching students to make animated Instagram reels with this kit. Each lesson has the exact prompt to paste, what the student does, and what they should have at the end.

| Lesson | Topic | Prompt | Time |
|---|---|---|---|
| 0 | Before class | (no prompt) | 15 min, at home |
| 1 | Download the kit and set up | Prompt 1 | 60–90 min |
| 2 | Tour of the styles | `/reel-help` | 20 min |
| 3 | Study a reel's style | `/reel-study <URL>` | 30–40 min |
| 4 | Write the script and design the scenes | `/reel-script` | 30–45 min |
| 5 | Make the video | `/reel-video edit/<folder>` | 1–3 h |
| 6 | Save to the library and make reel 2 | `/reel-script` + `/reel-video` | per reel |

---

## Lesson 0: before class (students do this at home)

1. Install **Claude Code**: https://claude.com/claude-code (sign in with a Claude plan).
   - Windows: also install **Git for Windows**: https://git-scm.com/download/win
   - macOS: also install **Homebrew**: https://brew.sh
2. Create an **ElevenLabs** account at https://elevenlabs.io. The free plan is fine for learning.
3. Make an **empty folder** for reels, e.g. `Reels` in Documents.
4. Check for about **10 GB free disk** space.

---

## Lesson 1: download the kit and set up

Open Claude Code in the empty folder and paste **Prompt 1**:

```text
Download the reel-animator kit from https://github.com/thoalib/reel-animator into THIS folder. The files must land directly in this folder, not in a subfolder.
- If this folder is empty: git clone https://github.com/thoalib/reel-animator.git .
- If it isn't empty: git init, then git remote add origin https://github.com/thoalib/reel-animator.git, then git fetch origin, then git checkout -t origin/main. If git says files would be overwritten, stop and tell me which ones.
- If git isn't installed: download https://github.com/thoalib/reel-animator/archive/refs/heads/main.zip and move the contents of its reel-animator-main folder (including the hidden .claude folder) into this folder.
Then read .claude/skills/reel-setup/SKILL.md and run it: check my computer, then install what's missing, asking me before each install.
```

During setup the student will:
- **Approve each install.** Claude says what it installs and how big it is.
- **Install HyperFrames** by typing the two commands Claude shows, then restarting Claude Code in the same folder:
  ```text
  /plugin marketplace add heygen-com/hyperframes
  /plugin install hyperframes@hyperframes
  ```
  Then they type `/reel-setup` to continue.
- **Add the ElevenLabs key:** on elevenlabs.io go to Developers → API keys → Create, and tick Text to Speech plus Models, Voices and User (read). Paste the key **into the `.env` file**, never into the chat.
- **Help download the music**, clicking Download on a Pixabay page if Claude asks.

**Done when:** Claude shows a ✅ table and a 3-second test video with a waving character, a 3D cube and English and Malayalam text.

Teaching points:
- Claude asks before installing anything.
- Keys stay in `.env`.
- Every music file gets a line in the licence log (`Assets/README.md`).

---

## Lesson 2: tour of the styles

```text
/reel-help
```

Then try it with an idea:

```text
/reel-help I want to explain how a pressure cooker works
```

Show the 7 styles (3D-X, 3D-W, 3D-D, 2D-S, 2D-P, 2D-L, FT) and watch the 4 reference reels linked in `README.md` together. Discuss *why* each one holds attention: pacing, captions, sound on every action.

**Done when:** each student has picked a style and an idea for their first reel.

---

## Lesson 3: study a reel's style

Each student brings a reel they like:

```text
/reel-study https://www.instagram.com/reel/XXXXXXXXXXX/
```

Claude downloads it privately and then:
- finds every cut and makes frame sheets
- transcribes the voice and measures the sound
- writes `References/<folder>/study.md`: beats, look, captions, sound, pace, and a **copy-risk list**
- says which style it matches, or offers to create a new style skill

**Done when:** the student can explain the reel's structure in their own words.

Teaching point: we learn **how** a reel is made, never **what** it says. The copy-risk list shows what must never be reused.

---

## Lesson 4: write the script and design the scenes

```text
/reel-script
```

Claude asks for the topic, style, language, length and an optional reference reel. Students can also give everything in one line:

```text
/reel-script why a phone gets hot while fast-charging, 3D-X, Malayalam, 45 s
/reel-script a true story about a clever trade, 2D-S, English, 50 s, reference: References/<folder>/study.md
/reel-script a moral about sharing, 2D-P, no voice, 15 s
```

Claude writes these files in `edit/<date>-<topic>/`:

| File | Contents |
|---|---|
| `facts.md` | every claim with 2 sources |
| `cast.md` | the characters, plus a **scene design sheet for every location**: place, era, people, mood, depth layers, specific objects, story props, light, weather and background life, all designed from the story itself |
| `script.md` | the beats, voice lines and captions |
| `shotlist.md` | every shot: time, voice line, set, characters and poses, props, animation and camera, caption, sound effect, music and technique |

The student reads it, asks for changes ("make the shop busier", "set it at night in the rain", "make the hook shorter"), and then says **approve**.

**Done when:** `script.md` and `shotlist.md` start with `APPROVED`.

Teaching point: the script and the scene design are where the quality comes from. Push students to ask for specific, story-true details.

---

## Lesson 5: make the video

```text
/reel-video edit/<the folder from lesson 4>
```

Claude goes through these steps:
1. Shows the voice text and character count, and generates the voice after a yes. The free plan is about 10k characters a month, roughly 8–10 reels.
2. Builds each set from its design sheet, then the characters, animation, captions and sound.
3. Shows a **contact sheet** of snapshots. The student reviews it ("the sign is cut off", "make the rain heavier") and Claude fixes it.
4. Renders and masters the audio, then saves `Exports/<name>_v1.mp4` and `caption.md` (with sources).

**Done when:** the student has the MP4 and the caption, and has posted it, or saved it as a draft.

Teaching point: review like a director. Check every shot against the scene checklist: can you tell where and when it is with the sound off?

---

## Lesson 6: save to the library and make reel 2

At the end of `/reel-video`, Claude offers to save the new sets, characters and props to the student's private `Library/`. Say yes to the good ones.

For the next reel, `/reel-script` checks the library first. A saved tea shop, classroom or bus stop can be re-dressed for a new story: new time of day, weather or props. A recurring character keeps the same look across a series.

**Homework:** one reel in a different family (if the first was 2D, try 3D or a wordless parable).

---

## Good to know

- **Updating the kit:** run `git pull` in the folder. Students' own work (`edit/`, `Exports/`, `References/`, `Library/`, `.env`) is never touched.
- **Out of ElevenLabs characters:** make a wordless `2D-P` parable, or wait for the monthly reset.
- **Disk:** keep 5 GB free. Blender (photoreal 3D) is optional and installed only on request inside `/reel-video`; it needs 30–50 GB.
- **Stuck:** ask Claude in the same session, "what failed and what's the smallest fix?", or run `/reel-setup check`.
- **Rules to repeat every class:**
  - no AI images
  - every asset logged
  - original stories only
  - facts with sources
  - digits in captions
  - nothing animated before the script is approved
