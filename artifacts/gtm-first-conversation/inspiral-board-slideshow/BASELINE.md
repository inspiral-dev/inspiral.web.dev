# Homepage and seven-slide baseline — 17 December 2026

This baseline preserves the approved homepage, presentation source, presenter notes,
recordings, fonts and original/shared SVG illustrations. The deck remains seven slides.
No new PowerPoint or consolidated MP4 export is included.

## Restore and run

From the repository root, install dependencies with `pnpm install --frozen-lockfile`.
Run `npm run build` to validate the website. Start development with
`npm run dev -- --background`.

Rebuild the deck with:

```sh
python3 artifacts/gtm-first-conversation/inspiral-board-slideshow/build.py
```

Serve this deck directory with an HTTP server to open `index.html` and its local
presentation player. The generated composition and required player libraries are
included. `live-demo.js` owns the presentation holds, callouts and replay behavior.
Homepage videos intentionally use normal playback controls.

## Media and shared sources

Active recordings: `inspiral-knowledge-chatgpt-demo-10s.mp4` and
`content-studio-demo-v2.mp4`, under `composition/assets/`. Copies under
`public/videos/` support the homepage. Earlier recordings are retained alongside them.

Shared originals and capability variants are preserved under `src/assets/`.
The build reads those files and the font files in `public/fonts/`. Keep these
with the presentation when restoring it. Local caches and review screenshots
are excluded from Git; the separate full baseline archive preserves those too.
