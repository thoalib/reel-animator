# Teaching script: what to tell students

Students need only 3 things before class:
- [Claude Code](https://claude.com/claude-code). On Windows, also [Git for Windows](https://git-scm.com/download/win).
- An [ElevenLabs](https://elevenlabs.io) account. The free plan is fine to learn on.
- An empty folder, for example `Reels`.

Then they paste the prompts below into Claude Code, opened in that folder, one at a time.

---

## Prompt 1: download the kit and set up (once per computer)

```text
Download the reel-animator kit from https://github.com/thoalib/reel-animator into THIS folder. The files must land directly in this folder, not in a subfolder.
- If this folder is empty: git clone https://github.com/thoalib/reel-animator.git .
- If it isn't empty: git init, then git remote add origin https://github.com/thoalib/reel-animator.git, then git fetch origin, then git checkout -t origin/main. If git says files would be overwritten, stop and tell me which ones.
- If git isn't installed: download https://github.com/thoalib/reel-animator/archive/refs/heads/main.zip and move the contents of its reel-animator-main folder (including the hidden .claude folder) into this folder.
Then read .claude/skills/reel-setup/SKILL.md and run it: check my computer, then install what's missing, asking me before each install.
```

During setup, the student:
- creates an ElevenLabs API key and pastes it into the `.env` file, never into the chat
- types the two `/plugin …` commands for HyperFrames when Claude asks
- approves each install

When it's done, Claude shows a ✅ table and a 3-second test video.

Later, to update the kit, run `git pull` in the folder. Their own reels stay untouched.

## Prompt 2 (optional): learn a style from a reel you like

```text
/reel-study https://www.instagram.com/reel/XXXXXXXX/
```

Claude downloads the reel privately, finds the cuts, makes frame sheets, listens to the voice and music, and explains the beats, look, captions and sound. Then it says which kit style the reel matches, or offers to write a new style skill.

Good first examples: the 4 reels the kit was built from (links in `README.md`).

## Prompt 3: write the script

```text
/reel-script
```

Claude asks for the topic, style, language, length and an optional reference reel. Students can also type everything in one line:

```text
/reel-script why a phone gets hot while fast-charging, 3D-X, Malayalam, 45 s
/reel-script a true story about a clever trade, 2D-S, English, 50 s, reference: References/<folder>/study.md
/reel-script a moral about sharing, 2D-P, no voice, 15 s
```

Claude checks the facts, then writes the cast (characters, sets, props), the script, and a scene-by-scene shot list. Each shot lists the time, the voice line, the set, the characters and their poses, the props, the animation and camera move, the caption, the SFX, the music and the technique. The student reads it, asks for changes, and says "approve".

## Prompt 4: make the video

```text
/reel-video edit/<the folder /reel-script made>
```

Claude:
1. generates the voice, after showing the character count
2. builds the animation
3. shows a contact sheet of snapshots to review
4. renders and masters to −14 LUFS
5. saves `Exports/<name>_v1.mp4` with a caption draft that includes the sources

## Anytime

```text
/reel-help
/reel-help I want to explain how UPI payments work
```

This shows the styles, which one fits an idea, and the next command to run.
