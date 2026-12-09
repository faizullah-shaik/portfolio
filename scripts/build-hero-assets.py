#!/usr/bin/env python3
"""Build the hero video (walk-in, then a talking loop), portrait and OG image.

Usage:
    python3 scripts/build-hero-assets.py [path/to/intro.mp4] [path/to/photo.jpg]

Needs ffmpeg on PATH and numpy (pip install numpy).

The clip is expected to show the character walking in, stopping at the centre
and then talking (Google Flow / Veo, plain white studio, static camera).

What it does
1. Tracks the character in every frame. The crop is centred on where they
   stand and is wide enough to include the whole walk-in, head to toe.
   (On phones the page crops the sides with object-fit: cover, so the character
   walks in from the edge of the screen.)
2. Finds where the voice starts. The loop point is 0.1 s before that, while
   the character is already standing still. It's written to
   src/lib/hero-timing.json for the Hero component.
3. Picture: the last 0.4 s cross-fades into the frame at the loop point,
   which gets a forced keyframe. So when playback jumps from the end back to the
   loop point, the image doesn't jump. Nothing is retimed, so lips stay in sync.
4. Whitens the background with colorlevels so it disappears under
   mix-blend-mode: darken on the page.
5. Audio: short fades at both ends of the loop, so it never clicks.
6. Exports hero.mp4 (H.264 + AAC 96k, faststart), hero.webm (VP9 + Opus 80k), a poster,
   portrait-bust.jpg (480x600) from the photo, and og.jpg (1200x630).
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "..", "intro.mp4")
PHOTO = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "..", "Linkedin.jpg")
OUT = os.path.join(ROOT, "public", "hero")
PUB = os.path.join(ROOT, "public")
TIMING = os.path.join(ROOT, "src", "lib", "hero-timing.json")
FADE = 0.4
OUT_H = 840
WHITE = 0.90  # Veo renders this studio at ~233-241/255; /0.90 pushes it to white
PAPER = "0xede6d6"
SR = 48000
TRACK_FPS = 8


def run(*args, capture=False):
    r = subprocess.run(args, check=True, capture_output=capture)
    return r.stdout if capture else None


def probe(path):
    out = run("ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,r_frame_rate",
              "-show_entries", "format=duration", "-of", "json", path, capture=True)
    j = json.loads(out)
    v = next(s for s in j["streams"] if s["codec_type"] == "video")
    num, den = v["r_frame_rate"].split("/")
    return int(v["width"]), int(v["height"]), float(j["format"]["duration"]), float(num) / float(den)


def track(path, w, h):
    """Per-frame bounding boxes of the character (full-res pixels), sampled at TRACK_FPS."""
    sw, sh = w // 4, h // 4
    raw = run("ffmpeg", "-v", "error", "-i", path, "-vf", f"fps={TRACK_FPS},scale={sw}:{sh},format=gray",
              "-f", "rawvideo", "-", capture=True)
    frames = np.frombuffer(raw, np.uint8).reshape(-1, sh, sw)
    edge = 3  # ignore letterbox lines
    boxes = []
    for f in frames:
        ys, xs = np.nonzero(f[edge:sh - edge, edge:sw - edge] < 170)
        if len(xs):
            boxes.append(((xs.min() + edge) * 4, (ys.min() + edge) * 4, (xs.max() + edge) * 4, (ys.max() + edge) * 4))
        else:
            boxes.append(None)
    return boxes


def read_audio(path, dur):
    raw = run("ffmpeg", "-v", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-", capture=True)
    a = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    n = int(round(dur * SR))
    return np.pad(a, ((0, max(0, n - len(a))), (0, 0)))[:n]


def speech_start(a):
    """First 50 ms window louder than 25% of the peak (footsteps stay well below that)."""
    win = SR // 20
    rms = np.sqrt(np.mean(a[: len(a) // win * win].reshape(-1, win, 2) ** 2, axis=(1, 2)))
    return np.nonzero(rms > rms.max() * 0.25)[0][0] * win / SR


def main():
    os.makedirs(OUT, exist_ok=True)
    w, h, dur, fps = probe(SRC)
    boxes = track(SRC, w, h)
    audio = read_audio(SRC, dur)

    loop_start = max(0.0, round(speech_start(audio) - 0.1, 3))
    loop_start = round(round(loop_start * fps) / fps, 4)  # on a frame boundary

    # Where the character stands once the walk is over.
    standing = [b for i, b in enumerate(boxes) if b and i / TRACK_FPS >= loop_start]
    cx = int(np.median([(b[0] + b[2]) / 2 for b in standing]))
    seen = [b for b in boxes if b]
    x0 = min(b[0] for b in seen)
    y0 = min(b[1] for b in seen)
    y1 = max(b[3] for b in seen)
    half = max(cx - x0, max(b[2] for b in seen) - cx) + 24
    half = min(half, cx, w - cx)
    edge = 8
    top = max(edge, y0 - 16)
    bottom = min(h - edge, y1 + 20)
    cw, ch = (2 * half) // 2 * 2, (bottom - top) // 2 * 2
    cx0 = cx - cw // 2
    out_w = int(round(OUT_H * cw / ch / 2)) * 2
    print(f"source {w}x{h} {dur:.2f}s @ {fps:g}fps; voice at {loop_start + 0.1:.2f}s; loop from {loop_start:.2f}s")
    print(f"stands at x={cx}; crop={cw}:{ch}:{cx0}:{top} -> {out_w}x{OUT_H}")

    look = (f"crop={cw}:{ch}:{cx0}:{top},scale={out_w}:{OUT_H}:flags=lanczos,"
            f"colorlevels=rimax={WHITE}:gimax={WHITE}:bimax={WHITE},format=yuv420p")

    # Audio: micro fades at the loop point, the end and the very start.
    m = int(0.015 * SR)
    ramp = np.linspace(0, 1, m, dtype=np.float32)[:, None]
    audio[:m] *= ramp
    tail = int(0.25 * SR)
    audio[-tail:] *= np.cos(np.linspace(0, np.pi / 2, tail, dtype=np.float32))[:, None]

    with tempfile.TemporaryDirectory() as tmp:
        loop_frame = os.path.join(tmp, "loop.png")
        run("ffmpeg", "-v", "error", "-y", "-ss", f"{loop_start:.4f}", "-i", SRC, "-frames:v", "1", loop_frame)
        wav = os.path.join(tmp, "audio.f32")
        audio.astype(np.float32).tofile(wav)
        vf = (f"[0:v]{look},fps={fps:g},settb=AVTB[main];"
              f"[1:v]{look},fps={fps:g},settb=AVTB[still];"
              f"[main][still]xfade=transition=fade:duration={FADE}:offset={dur - FADE:.4f}[v]")
        common = ["-i", SRC, "-loop", "1", "-t", f"{FADE}", "-i", loop_frame,
                  "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", wav,
                  "-filter_complex", vf, "-map", "[v]", "-map", "2:a", "-t", f"{dur:.4f}",
                  "-force_key_frames", f"0,{loop_start:.4f}"]
        run("ffmpeg", "-v", "error", "-y", *common,
            "-c:v", "libx264", "-crf", "24", "-preset", "slow", "-pix_fmt", "yuv420p", "-profile:v", "high",
            "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", os.path.join(OUT, "hero.mp4"))
        run("ffmpeg", "-v", "error", "-y", *common,
            "-c:v", "libvpx-vp9", "-crf", "36", "-b:v", "0", "-row-mt", "1",
            "-c:a", "libopus", "-b:a", "80k", os.path.join(OUT, "hero.webm"))
        # Poster = first frame, so nothing jumps when playback starts.
        run("ffmpeg", "-v", "error", "-y", "-i", SRC, "-frames:v", "1", "-vf", look.replace(",format=yuv420p", ""),
            "-q:v", "3", os.path.join(OUT, "hero-poster.jpg"))

    with open(TIMING, "w") as f:
        json.dump({"loopStart": loop_start, "duration": round(dur, 3), "width": out_w, "height": OUT_H}, f, indent=2)
        f.write("\n")

    # Portrait (head to shirt) from the real photo, 480x600.
    if os.path.exists(PHOTO):
        pw, ph, _, _ = probe(PHOTO)
        bh = int(ph * 0.96)
        bw = int(bh * 480 / 600)
        bx = int(pw * 0.39 - bw / 2)  # face sits a little left of centre in this photo
        bx = max(0, min(pw - bw, bx))
        run("ffmpeg", "-v", "error", "-y", "-i", PHOTO, "-vf",
            f"crop={bw}:{bh}:{bx}:0,scale=480:600:flags=lanczos", "-q:v", "3",
            os.path.join(PUB, "portrait-bust.jpg"))
        # OG image 1200x630: photo centred on the page colour.
        run("ffmpeg", "-v", "error", "-y", "-i", PHOTO, "-vf",
            f"scale=-2:630,pad=1200:630:(ow-iw)/2:0:color={PAPER},format=yuv420p", "-q:v", "4",
            os.path.join(PUB, "og.jpg"))
    print("done:", sorted(os.listdir(OUT)), "timing:", TIMING)


if __name__ == "__main__":
    main()
