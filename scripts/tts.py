#!/usr/bin/env python3
"""Make a voice-over with ElevenLabs and get word timings for captions and lip sync.

Works on macOS, Windows and Linux (needs Python 3.8+ and ffmpeg on PATH). Standard library only.

  python3 scripts/tts.py --text-file edit/<reel>/vo/narrator.txt --voice <VOICE_ID> --out edit/<reel>/vo --name narrator
  python3 scripts/tts.py ... --lang ml --speed 1.2      # Malayalam, sped up 1.2x
  python3 scripts/tts.py ... --dry-run                  # only count characters, no API call
  python3 scripts/tts.py ... --from-json old.json       # rebuild files from a saved response, no API call

Writes into --out:
  <name>_req.json     the request (no key)
  <name>_ts.json      the API response without the audio
  <name>_raw.mp3      the voice as generated
  <name>.mp3          sped up (if --speed) and normalised to -16 LUFS
  <name>_words.json   [{"w": word, "s": start, "e": end}] in seconds, matching <name>.mp3

The key is read from the ELEVENLABS_API_KEY environment variable or the .env file in the project root.
It is never printed.
"""
import argparse
import base64
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

API = "https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps"


def read_key():
    key = os.environ.get("ELEVENLABS_API_KEY")
    if key:
        return key.strip()
    for folder in [Path.cwd(), *Path.cwd().parents]:
        env = folder / ".env"
        if env.is_file():
            for line in env.read_text(encoding="utf-8", errors="ignore").splitlines():
                if line.strip().startswith("ELEVENLABS_API_KEY="):
                    return line.split("=", 1)[1].strip().strip('"').strip("'")
    sys.exit("No ELEVENLABS_API_KEY found (set it in .env as ELEVENLABS_API_KEY=your-own-key).")


def words_from_alignment(al, speed=1.0, offset=0.0):
    chars = al["characters"]
    st = al["character_start_times_seconds"]
    en = al["character_end_times_seconds"]
    words, cur, s, e = [], "", None, None
    for ch, a, b in zip(chars, st, en):
        if ch.isspace():
            if cur:
                words.append({"w": cur, "s": s, "e": e})
            cur, s, e = "", None, None
            continue
        if not cur:
            s = a
        cur += ch
        e = b
    if cur:
        words.append({"w": cur, "s": s, "e": e})
    for w in words:
        w["s"] = round(w["s"] / speed + offset, 3)
        w["e"] = round(w["e"] / speed + offset, 3)
    return words


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit("ffmpeg failed:\n" + r.stderr[-1500:])
    return r


def duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(path)])
    return float(r.stdout.strip())


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--text-file", required=True)
    p.add_argument("--voice", help="ElevenLabs voice ID (see Assets/voices.md)")
    p.add_argument("--out", required=True)
    p.add_argument("--name", default="vo")
    p.add_argument("--model", default="eleven_v3")
    p.add_argument("--lang", help='language_code, e.g. "ml" for Malayalam (omit for English)')
    p.add_argument("--stability", type=float, default=0.5)
    p.add_argument("--speed", type=float, default=1.0, help="tempo after generation, e.g. 1.2")
    p.add_argument("--lufs", type=float, default=-16.0)
    p.add_argument("--dry-run", action="store_true")
    p.add_argument("--from-json", help="use a saved API response instead of calling the API")
    a = p.parse_args()

    text = Path(a.text_file).read_text(encoding="utf-8").strip()
    print(f"characters: {len(text)}")
    if a.dry_run:
        return
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)

    body = {"text": text, "model_id": a.model, "voice_settings": {"stability": a.stability}}
    if a.lang:
        body["language_code"] = a.lang
    (out / f"{a.name}_req.json").write_text(json.dumps(body, ensure_ascii=False, indent=1), encoding="utf-8")

    if a.from_json:
        resp = json.loads(Path(a.from_json).read_text(encoding="utf-8"))
    else:
        if not a.voice:
            sys.exit("--voice is required unless --from-json is used")
        req = urllib.request.Request(
            API.format(voice=a.voice),
            data=json.dumps(body).encode("utf-8"),
            headers={"xi-api-key": read_key(), "Content-Type": "application/json", "Accept": "application/json"},
        )
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                resp = json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            sys.exit(f"ElevenLabs error {err.code}: {err.read().decode('utf-8', 'ignore')[:500]}")

    raw = out / f"{a.name}_raw.mp3"
    raw.write_bytes(base64.b64decode(resp["audio_base64"]))
    meta = {k: v for k, v in resp.items() if k != "audio_base64"}
    (out / f"{a.name}_ts.json").write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")

    final = out / f"{a.name}.mp3"
    filters = []
    if abs(a.speed - 1.0) > 1e-6:
        filters.append(f"atempo={a.speed}")
    filters.append(f"loudnorm=I={a.lufs}:TP=-1.5:LRA=7")
    run(["ffmpeg", "-y", "-v", "error", "-i", str(raw), "-af", ",".join(filters), "-ar", "48000", "-b:a", "192k", str(final)])

    words = words_from_alignment(resp["alignment"], speed=a.speed)
    (out / f"{a.name}_words.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")

    d = duration(final)
    wps = len(words) / d if d else 0
    print(f"wrote {final} ({d:.2f} s, {len(words)} words, {wps:.2f} words/s) and {a.name}_words.json")


if __name__ == "__main__":
    main()
