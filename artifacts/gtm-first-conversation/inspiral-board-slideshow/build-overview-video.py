"""Encode the approved narration after its cues match the captured slides."""
from pathlib import Path
import os
import subprocess

root = Path(__file__).resolve().parent
audio = root / "narration"
frames = Path("/tmp/inspiral-overview-frames")
output = Path(os.environ.get("INSPIRAL_VIDEO_OUTPUT", "public/videos/inspiral-overview-full-story.mp4"))
silent = output.with_name("inspiral-overview-visual.tmp.mp4")
visual_source = os.environ.get("INSPIRAL_VISUAL_SOURCE")

# The cue sheet covers the fourteen-slide, 165-second cut.
if not visual_source:
    frame_count = len(list(frames.glob("frame-*.jpg")))
    if frame_count != 165 * 15:
        raise RuntimeError(
            f"Narration cues cover 165 seconds, but the capture has {frame_count / 15:.1f} seconds."
        )

clips = [
    (0, "enterprise-opening-clear-ai.wav"),
    (6, "enterprise-why.wav"),
    (13, "enterprise-meaning.wav"),
    (21, "ai-narration-20261217-221639.wav"),
    (29, "enterprise-discovery.wav"),
    (37, "enterprise-memory.wav"),
    (45, "enterprise-use-cases.wav"),
    (53, "enterprise-chatgpt-clear.wav"),
    (71, "enterprise-contentstudio-agentic-intro.wav"),
    (86.4, "ai-narration-20261217-223540.wav"),
    (94.8, "enterprise-contentstudio-agentic-approval.wav"),
    (98.9, "ai-narration-20261217-223540-2.wav"),
    (106.3, "enterprise-contentstudio-published.wav"),
    (110.9, "ai-narration-20261217-223540-3.wav"),
    (118, "quality-control-20261218.wav"),
    (129, "shared-operations-20261218.wav"),
    (139, "ai-narration-20261217-221518-2.wav"),
    (149, "ai-narration-20261217-221646-3.wav"),
    (154.1, "enterprise-roadmap-bridge.wav"),
    (157, "closing-reference-website-20261218.wav"),
]

if visual_source:
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-i", visual_source, "-map", "0:v:0", "-c:v", "copy", "-an", str(silent),
    ], check=True)
else:
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-framerate", "15", "-i", str(frames / "frame-%06d.jpg"),
        "-c:v", "libx264", "-preset", "medium", "-crf", "21",
        "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", str(silent),
    ], check=True)

command = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(silent)]
for _, name in clips:
    command += ["-i", str(audio / name)]
filters = [
    f"[{index}:a]adelay={round(start * 1000)},aformat=sample_rates=48000:channel_layouts=mono[a{index}]"
    for index, (start, _) in enumerate(clips, 1)
]
filters.append(
    "".join(f"[a{index}]" for index in range(1, len(clips) + 1))
    + f"amix=inputs={len(clips)}:normalize=0:duration=longest,atrim=0:165,alimiter=limit=0.9[aout]"
)
command += [
    "-filter_complex", ";".join(filters), "-map", "0:v:0", "-map", "[aout]",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    str(output),
]
subprocess.run(command, check=True)
silent.unlink()
print(output)
