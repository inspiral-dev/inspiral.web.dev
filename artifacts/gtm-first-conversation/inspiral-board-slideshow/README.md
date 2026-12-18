# Inspiral — fourteen-slide presentation and video composition

Homepage and slide 1 share `src/assets/hero-master.svg` and `src/assets/hero-copy.json`.
The build copies the SVG without modification and uses the same Newsreader and
DM Sans font files from `public/fonts`. The opening retains the Controlled AI,
Quality, Validation and Human Accountability strip.

Order: opening, Why Inspiral, Meaning, enterprise knowledge comparison, Knowledge Discovery, Organizational Memory,
Use Cases, ChatGPT demo, ContentStudio demo, Quality / Control / Human Accountability,
Shared Operations, Technology architecture, Roadmap, closing contact.
Slides 10 and 11 separate the original nine capabilities while retaining its
icons, embedded fonts and colours.
Existing demo pauses and replay behavior remain.
Meaning opens on the Capability example for the narrated hold, then cycles to
the other sources. The homepage SVG keeps its own animation timing.
The original full layered SVG stays on Organizational Memory.

Run `python3 build.py` after changing shared assets or slide sources.
Run `npx hyperframes present ./composition` to present. The HTML composition is
also the video source; rebuilding does not export a new MP4 or PowerPoint file.
The 14-slide narrated master is `public/videos/inspiral-overview-full-story.mp4`.
The enterprise narration WAVs and their cues are in `narration/` and
`build-overview-video.py`. `tighten-overview-video.py` leaves a roughly
1.3-second quiet beat at ordinary slide changes while preserving the ChatGPT
and ContentStudio demo holds. The current cut is 2 minutes 38 seconds. The
previous 12-slide cut is preserved in `baselines/`.
To render it again, run `node render-overview-video.mjs`, then
`python3 build-overview-video.py` into a temporary MP4, then
`python3 tighten-overview-video.py TEMP.mp4 FINAL.mp4` from this directory.
Set `INSPIRAL_VISUAL_SOURCE` on the build step to remux an existing picture
track without recapturing the slideshow.
