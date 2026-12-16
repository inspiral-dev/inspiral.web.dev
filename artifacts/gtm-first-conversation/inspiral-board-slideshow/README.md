# Inspiral — seven-slide presentation and video composition

Homepage and slide 1 share `src/assets/hero-master.svg` and `src/assets/hero-copy.json`.
The build copies the SVG without modification and uses the same Newsreader and
DM Sans font files from `public/fonts`. Both retain the Controlled AI, Quality,
Validation and Human Accountability strip.

Order: opening, Why Inspiral, Meaning, Knowledge Discovery, Organizational Memory,
ChatGPT demo, ContentStudio demo. Existing demo pauses and replay behavior remain.
The original full layered SVG stays on Organizational Memory.

Run `python3 build.py` after changing shared assets or slide sources.
Run `npx hyperframes present ./composition` to present. The HTML composition is
also the video source; rebuilding does not export a new MP4 or PowerPoint file.
