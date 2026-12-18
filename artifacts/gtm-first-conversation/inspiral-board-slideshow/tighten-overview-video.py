"""Remove quiet end holds from the narrated Overview cut.

The ranges are on the original 165-second timeline. They stop before the next
slide begins, so its first frame and narration stay together. The ChatGPT and
ContentStudio demonstration holds are left intact.
"""
from pathlib import Path
import subprocess
import sys

if len(sys.argv) != 3:
    raise SystemExit("usage: python3 tighten-overview-video.py INPUT.mp4 OUTPUT.mp4")

source = Path(sys.argv[1]).resolve()
output = Path(sys.argv[2]).resolve()
if source == output:
    raise SystemExit("input and output must be different files")

cuts = [
    (5.7, 6.0),
    (12.8, 13.0),
    (20.5, 21.0),
    (28.2, 29.0),
    (36.0, 37.0),
    (43.8, 45.0),
    (52.1, 53.0),
    (117.4, 118.0),
    (127.9, 129.0),
    (138.6, 139.0),
]
duration = 165.0
kept = []
previous = 0.0
for start, end in cuts:
    if start <= previous or end <= start or end >= duration:
        raise ValueError(f"invalid cut {start}–{end}")
    kept.append((previous, start))
    previous = end
kept.append((previous, duration))

filters = []
for index, (start, end) in enumerate(kept):
    filters.append(f"[0:v]trim=start={start}:end={end},setpts=PTS-STARTPTS[v{index}]")
    filters.append(f"[0:a]atrim=start={start}:end={end},asetpts=PTS-STARTPTS[a{index}]")
inputs = "".join(f"[v{index}][a{index}]" for index in range(len(kept)))
filters.append(f"{inputs}concat=n={len(kept)}:v=1:a=1[v][a]")
output.parent.mkdir(parents=True, exist_ok=True)
subprocess.run([
    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(source),
    "-filter_complex", ";".join(filters), "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-pix_fmt", "yuv420p",
    "-r", "15", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    str(output),
], check=True)
print(output)
