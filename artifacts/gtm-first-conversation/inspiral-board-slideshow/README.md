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
The original full layered SVG stays on Organizational Memory.

Run `python3 build.py` after changing shared assets or slide sources.
Run `npx hyperframes present ./composition` to present. The HTML composition is
also the video source; rebuilding does not export a new MP4 or PowerPoint file.
The 14-slide narrated master is `public/videos/inspiral-overview-full-story.mp4`
(2 minutes 45 seconds). The previous 12-slide cut is preserved in `baselines/`.
To render it again, run `node render-overview-video.mjs` and then
`python3 build-overview-video.py` from this directory.
