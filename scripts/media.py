#!/usr/bin/env python3
"""Study and check helpers around ffmpeg. Works on macOS, Windows and Linux (Python 3.8+, ffmpeg on PATH).

  python3 scripts/media.py info     VIDEO                 duration, size, fps, audio
  python3 scripts/media.py cuts     VIDEO [--thresh 0.3]  shot cuts -> cuts.json, prints shot stats
  python3 scripts/media.py sheet    VIDEO [--every 1] [--shots cuts.json] [--out sheet.jpg]
                                                          contact sheet with timestamps (4 columns)
  python3 scripts/media.py loudness MEDIA                 integrated LUFS, loudness range, true peak
  python3 scripts/media.py spectrum MEDIA [--out spectrum.png]
  python3 scripts/media.py silence  MEDIA [--db -40] [--min 0.3]
  python3 scripts/media.py master   MEDIA --out OUT.mp4 [--lufs -14]   two-pass loudnorm, video copied
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
FONT = HERE.parent / "Assets" / "fonts" / "Inter-SemiBold.otf"


def sh(cmd, check=True):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and r.returncode != 0:
        sys.exit("command failed: " + " ".join(cmd[:4]) + "\n" + r.stderr[-1500:])
    return r


def probe(path):
    r = sh(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)])
    return json.loads(r.stdout)


def info(a):
    d = probe(a.media)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), None)
    au = next((s for s in d["streams"] if s["codec_type"] == "audio"), None)
    out = {"duration": round(float(d["format"]["duration"]), 3)}
    if v:
        num, den = v["r_frame_rate"].split("/")
        out.update(width=v["width"], height=v["height"], fps=round(int(num) / int(den), 3), vcodec=v["codec_name"])
    if au:
        out.update(acodec=au["codec_name"], channels=au.get("channels"), sample_rate=au.get("sample_rate"))
    print(json.dumps(out, indent=1))


def cuts(a):
    r = sh(["ffmpeg", "-hide_banner", "-i", str(a.media), "-vf", f"select='gt(scene,{a.thresh})',showinfo", "-f", "null", "-"], check=False)
    times = [float(m) for m in re.findall(r"pts_time:([0-9.]+)", r.stderr)]
    dur = float(probe(a.media)["format"]["duration"])
    bounds = [0.0] + times + [dur]
    shots = [{"start": round(s, 3), "end": round(e, 3), "len": round(e - s, 3)} for s, e in zip(bounds, bounds[1:]) if e - s > 0.05]
    out = Path(a.out or Path(a.media).with_name("cuts.json"))
    out.write_text(json.dumps(shots, indent=1))
    lens = [s["len"] for s in shots]
    print(f"{len(shots)} shots in {dur:.2f} s | average {sum(lens)/len(lens):.2f} s | longest {max(lens):.2f} s | shortest {min(lens):.2f} s -> {out}")


def sheet(a):
    media = Path(a.media)
    out = Path(a.out or media.with_name("sheet.jpg"))
    font = str(FONT).replace("\\", "/").replace(":", "\\:")
    label = f"drawtext=fontfile='{font}':text='%{{pts\\:hms}}':x=12:y=12:fontsize=44:fontcolor=white:box=1:boxcolor=black@0.6"
    if a.shots:
        shots = json.loads(Path(a.shots).read_text())
        times = [round((s["start"] + s["end"]) / 2, 3) for s in shots]
    else:
        dur = float(probe(media)["format"]["duration"])
        times = [round(t * a.every, 3) for t in range(int(dur / a.every) + 1)]
    # pick exactly one frame per timestamp, by frame number
    v = next(s for s in probe(media)["streams"] if s["codec_type"] == "video")
    num, den = v["r_frame_rate"].split("/")
    fps = int(num) / int(den)
    last = int(float(probe(media)["format"]["duration"]) * fps) - 1
    frames = sorted({min(int(t * fps), last) for t in times})
    sel = "+".join(f"eq(n\\,{n})" for n in frames)
    times = frames
    rows = (len(times) + 3) // 4
    vf = f"select='{sel}',{label},scale=360:-2,tile=4x{rows}:padding=6:color=black"
    sh(["ffmpeg", "-y", "-v", "error", "-i", str(media), "-vf", vf, "-fps_mode", "vfr", "-frames:v", "1", "-q:v", "3", str(out)])
    print(f"{len(times)} frames -> {out}")


def loudness(a):
    r = sh(["ffmpeg", "-hide_banner", "-nostats", "-i", str(a.media), "-af", "ebur128=peak=true", "-f", "null", "-"], check=False)
    tail = r.stderr[r.stderr.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[0-9.]+) LUFS", tail)
    lra = re.search(r"LRA:\s+([0-9.]+) LU", tail)
    tp = re.search(r"Peak:\s+(-?[0-9.inf]+) dBFS", tail)
    print(json.dumps({"integrated_lufs": i and float(i.group(1)), "lra_lu": lra and float(lra.group(1)), "true_peak_dbfs": tp and tp.group(1)}))


def spectrum(a):
    out = Path(a.out or Path(a.media).with_name("spectrum.png"))
    sh(["ffmpeg", "-y", "-v", "error", "-i", str(a.media), "-lavfi", "showspectrumpic=s=1600x600:legend=1", str(out)])
    print(f"-> {out}")


def silence(a):
    r = sh(["ffmpeg", "-hide_banner", "-i", str(a.media), "-af", f"silencedetect=n={a.db}dB:d={a.min}", "-f", "null", "-"], check=False)
    st = re.findall(r"silence_start: (-?[0-9.]+)", r.stderr)
    en = re.findall(r"silence_end: ([0-9.]+)", r.stderr)
    gaps = [{"start": float(s), "end": float(e)} for s, e in zip(st, en)]
    print(json.dumps(gaps))


def master(a):
    r = sh(["ffmpeg", "-hide_banner", "-i", str(a.media), "-af", f"loudnorm=I={a.lufs}:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], check=False)
    m = json.loads(r.stderr[r.stderr.rfind("{"):r.stderr.rfind("}") + 1])
    af = (f"loudnorm=I={a.lufs}:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
          f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,"
          "alimiter=limit=0.84:attack=2:release=60:level=false")
    sh(["ffmpeg", "-y", "-v", "error", "-i", str(a.media), "-c:v", "copy", "-af", af, "-ar", "48000", "-c:a", "aac", "-b:a", "320k", str(a.out)])
    print(f"-> {a.out}")
    loudness(argparse.Namespace(media=a.out))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    for name in ["info", "loudness", "spectrum", "silence", "cuts", "sheet", "master"]:
        s = sub.add_parser(name)
        s.add_argument("media")
        if name == "cuts":
            s.add_argument("--thresh", type=float, default=0.3)
            s.add_argument("--out")
        if name == "sheet":
            s.add_argument("--every", type=float, default=1.0)
            s.add_argument("--shots")
            s.add_argument("--out")
        if name == "spectrum":
            s.add_argument("--out")
        if name == "silence":
            s.add_argument("--db", type=float, default=-40)
            s.add_argument("--min", type=float, default=0.3)
        if name == "master":
            s.add_argument("--out", required=True)
            s.add_argument("--lufs", type=float, default=-14)
    a = p.parse_args()
    globals()[a.cmd](a)


if __name__ == "__main__":
    main()
