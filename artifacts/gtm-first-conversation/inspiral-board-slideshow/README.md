# Inspiral — twelve-slide presentation and video composition

Homepage and slide 1 share `src/assets/hero-master.svg` and `src/assets/hero-copy.json`.
The build copies the SVG without modification and uses the same Newsreader and
DM Sans font files from `public/fonts`. Both retain the Controlled AI, Quality,
Validation and Human Accountability strip.

Order: opening, Why Inspiral, Meaning, enterprise knowledge comparison, Knowledge Discovery, Organizational Memory,
Use Cases, ChatGPT demo, ContentStudio demo, Quality / Control / Shared Operations,
Technology architecture, Roadmap.
Slide 10 uses the approved nine-card mock and the same embedded fonts and colours.
Existing demo pauses and replay behavior remain.
The original full layered SVG stays on Organizational Memory.

Run `python3 build.py` after changing shared assets or slide sources.
Run `npx hyperframes present ./composition` to present. The HTML composition is
also the video source; rebuilding does not export a new MP4 or PowerPoint file.
