"""Insert the narrated reuse bridge at the Overview's Discovery-to-Memory cut."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
source, output = map(Path, sys.argv[1:3])
if source.resolve() == output.resolve():
    raise SystemExit("Use a separate output file.")
image = root / "composition/assets/knowledge-reuse-bridge.png"
voice = root / "narration/knowledge-reuse-heart.wav"
cut = 514 / 15
bridge = 10.2
duration = 158.133333
filters = [
    "[0:v]split=2[v0][v1]",
    "[v0]trim=end_frame=514,setpts=PTS-STARTPTS[before]",
    f"[1:v]fps=15,format=yuv420p,trim=duration={bridge},setpts=PTS-STARTPTS[bridge]",
    "[v1]trim=start_frame=514,setpts=PTS-STARTPTS[after]",
    "[before][bridge][after]concat=n=3:v=1:a=0[v]",
    "[0:a]aformat=sample_rates=48000:channel_layouts=mono,apad,asplit=2[a0][a1]",
    f"[a0]atrim=end={cut},asetpts=PTS-STARTPTS[ab]",
    f"[2:a]aformat=sample_rates=48000:channel_layouts=mono,adelay=500,apad,atrim=duration={bridge},asetpts=PTS-STARTPTS[am]",
    f"[a1]atrim=start={cut}:end={duration},asetpts=PTS-STARTPTS[aa]",
    "[ab][am][aa]concat=n=3:v=0:a=1[a]",
]
subprocess.run([
    "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
    "-i", str(source), "-loop", "1", "-framerate", "15", "-i", str(image),
    "-i", str(voice), "-filter_complex_threads", "2",
    "-filter_complex", ";".join(filters), "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p",
    "-r", "15", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    str(output),
], check=True)
