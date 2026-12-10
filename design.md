# Inspiral public website design system

**Status:** Site-wide design reference for the six current routes. This document states the intended visual rules; it is not a copy of the CSS.

## Source boundaries

- [Product Intent](https://chatgpt.com/space/page_c72ddc5389f48191b89177b7163932f1) and the [Claims and Evidence Register](https://chatgpt.com/space/page_13e60da9f4a481918adeead3440b7df5) govern meaning, claims and qualifications. The six implemented routes are listed in [README.md](README.md).
- The [Home](https://chatgpt.com/space/page_0ace68eb26008191a905634402db0265), [Meaning](https://chatgpt.com/space/page_2bddb5420b20819187237a70fcdb5d13), [Knowledge Discovery](https://chatgpt.com/space/page_79ca5849d8d0819196af1910c616b52a), and [Organizational Memory](https://chatgpt.com/space/page_25464f1ee91081918ebf5760eaac70d5) storyboards govern their respective stories, order, examples and motion. The [Quality, Control & Human Accountability](https://chatgpt.com/space/page_cedc6729cc808191af5c99592319031f) and [Shared Operations](https://chatgpt.com/space/page_b860413b550481918fa646a00e27f39d) capability sources govern the subjects of those pages; they are not viewport storyboards.
- Direction A [mobile](https://www.figma.com/design/WzrowW1AG7OyBaQKLdHhr0?node-id=3-15) and [desktop](https://www.figma.com/design/WzrowW1AG7OyBaQKLdHhr0?node-id=3-154) frames govern only the Home elements they show. Code records implementation, not approval. Do not present status such as **Valid**, **Accepted** or **Completed** as human approval.

## Shared implementation rules

These are the shared design roles for Home, Meaning, Knowledge Discovery, Organizational Memory, Quality & Control and Shared Operations.

| Role | Working value |
| --- | --- |
| Display and wordmark | Newsreader, weight 600 |
| Body and controls | DM Sans, weights 400–700 |
| Capability H1 | Newsreader, weight 600, tight leading; 43 px at 390 px for Meaning, Discovery, Memory and Shared Operations, 39 px for Quality's longer line, and about 75 px at 1440 px. Use one role with a documented narrow-width adjustment for Quality. |
| Capability section H2 | Newsreader, weight 600; the FAQ H2 is 35 px on phones and 52 px at 1440 px. Other section headings may respond to their evidence composition, but equivalent heading roles should align across pages. |
| Home approved headings | H1 36 px mobile / 62 px desktop; Meaning H2 27 px / 44 px, preserved as framed |
| Body | 16 px base; approximately 1.6 line-height in shared body text, with smaller sizes only for captions, labels and dense evidence |
| Core colors | Paper `#fffefa`; ink `#141c1f`; muted `#596366`; divider `#d1d6d4`; teal action `#1f6b5e` |
| Surfaces | Paper `#fffefa`; white cards `#fff`; soft `#f2f5f3` and accent `#eaf4f1` fills |
| Layout | Capability gutters are 18 px at 820 px and below, then grow with width toward the observed 72 px inset at 1440 px; readable text columns; content-led sections; two columns only while copy and evidence remain legible; compact navigation below 1100 px |
| Components | One header and Product menu; 56 px minimum pill actions; 1 px dividers; 16 px large-card radius; teal links; visible 3 px blue keyboard focus |

The tokens are in [global.css](src/styles/global.css). Shared styles establish a consistent reading and navigation system while page styles retain their storyboard-specific composition. The Product menu is an overlay below the stable header: it does not shift the page, and its small-screen panel stays within the viewport and scrolls when needed.

## Layout and responsive rules from the audit

- Keep the header, eyebrow, H1, introduction and primary action in a consistent reading order. Align the start of capability-page hero copy to the same inset after the header; the audited H1 top is about 112 px at 390 px, 144 px at 1024 px and 177 px at 1440 px across the five capability routes. Match H1 and H2 by information role, allowing line breaks to respond to the available width.
- Let hero and section height follow their content, with a consistent minimum top and bottom inset. A full-height composition is appropriate when its visual occupies and explains that space. Do not apply viewport height to an entire family of sections whose evidence is shorter; Organizational Memory's recorded-cluster, article and agent sections are the measured counterexample. Balance columns by the meaningful content at their top, then inspect the transition to the next section.
- Use one family of page gutters and section spacing for capability pages. Maintain a narrower text measure than the full evidence-card width. At every width listed under Review scope, keep content inside its gutters with no horizontal overflow or clipped text; keep body copy at least 16 px, with smaller type limited to labels and captions. Switch to one column before copy or evidence requires reducing body text below that size.
- On capability phone layouts at 390 × 844 and 440 × 956, keep the H1, introduction and primary action in the opening viewport, with the first evidence beginning there where the page composition permits. Let sections extend below the viewport when evidence needs room; do not shrink text or crop required evidence to force the full section above the fold.
- Use the same FAQ heading, sans-serif question typography, answer measure, row spacing and divider treatment across capability pages. Use “Common questions” without a final period. Keep the page-specific question text and answer. At phone widths, stack FAQ rows in reading order; verify the 320 px layout has no horizontal overflow.
- Treat repeated buttons, disclosures, evidence cards and status labels consistently. A disclosure's expanded content must remain inside the page gutter and retain a clear relationship to its summary.
- At 320 px, keep an action label and its directional icon on one line when the action is designed as a single pill. Preserve the minimum touch target; adapt label width, type or internal spacing before allowing an isolated arrow line.

## Images and evidence

- Use SVG for scalable line artwork and raster images for literal application captures and textured visuals. Select the format from source content, rendered sharpness and delivered bytes. An SVG container around a raster capture does not make the embedded text sharper.
- Frame evidence around the decision, record or relationship the section explains. At the rendered size in each applicable Review scope viewport, preserve every status, source, duration, cost or other value required to understand the example. If a required value cannot be read at that size, use a tighter crop or provide a full-size inspection link.
- Keep text-heavy screenshots front-facing. Review their labels at the smallest mobile image slot and at desktop size; when required text cannot be read without zooming, use a mobile crop or a full-size inspection link. Reserve tilt for illustrative layers, and do not let it distort the image's meaning.
- Size and position each image for its actual viewport slot. Check the source dimensions, rendered dimensions and bytes, and account for empty space inside the asset as well as CSS whitespace around it. Do not shrink text-heavy captures to fit a wide desktop slot; use a separate crop when needed.
- Lazy images must be checked after the section enters view. Images inside disclosures must be checked after expansion. Include source dimensions, rendered dimensions and bytes in asset decisions.

## CSS and Astro ownership

| Location | Owns | Does not own |
| --- | --- | --- |
| `global.css` and the shared capability stylesheet | Design tokens, body and typography defaults, page gutters, shared header/navigation, buttons, focus, FAQ anatomy and repeated section roles | A page's unique hero artwork, evidence composition or screenshot crop |
| Shared Astro components and their scoped styles | Internal layout and states of a repeated component, such as the header, disclosure or run replay | Broad selectors that change unrelated pages |
| Page CSS / page component styles | Story-specific grids, visual relationships, artwork framing and justified exceptions below | A second definition of shared H1, H2, FAQ, button or page-gutter rules |

Astro scopes component `<style>` rules by default, while shared CSS may be imported once by the site layout. Use that separation to reduce cascading overrides; do not move declarations solely to make the files look more uniform. [Astro styling guide](https://docs.astro.build/en/guides/styling/)

Use Astro's `<Image />` or `<Picture />` when a local imported raster asset benefits from responsive sizes, inferred dimensions or format conversion. `public/` images and native `<img>` elements are served without Astro image processing; existing asset endpoints require their own migration. Keep direct full-size URLs for literal evidence when visitors need to inspect the original. [Astro images guide](https://docs.astro.build/en/guides/images/)

The current self-hosted WOFF2 files are valid. Compare font loading and layout shift before adopting Astro's font API. Traditional page navigation remains appropriate; a client router is not a design-system requirement. [Astro fonts guide](https://docs.astro.build/en/guides/fonts/), [view transitions guide](https://docs.astro.build/en/guides/view-transitions/)

## Page-specific composition

- **Home:** Keep its eight-scene sequence, accepted Hero arrangement, 900 ms one-time settling motion and Meaning illustration pause control. Preserve exact Direction A type and color values for the elements in those frames; interpolate the Home H1 and Meaning H2 between those frame sizes at tablet widths. Story-scene artwork, illustration colors and lower-scene layouts remain specific to Home.
- **Meaning:** Keep the source and selected Outcome together in the opening, then Lineage, possible reuse and secondary run evidence. The paired source/Outcome cards and their wording hierarchy are specific to this story.
- **Knowledge Discovery:** Keep the recorded Explain finding, authority boundary and Capability → HAS CLAIM → Claim together. The original desktop capture and two original mobile crops remain distinct evidence assets; do not redraw them. Keep scope and run evidence secondary.
- **Organizational Memory:** Keep the two retained starting choices, their evidence, task fit and possible reuse in storyboard order. The two-choice opening, relationship treatment and status hierarchy are specific to this page.
- **Quality & Control:** Preserve the sequence from bounded tasks through meaning and relationship checks, path qualification and human decisions. The concise evidence examples can be denser than a narrative illustration, while their headings and FAQs follow the shared roles.
- **Shared Operations:** Keep workflow progression, spending, decisions, recovery and performance distinct in the story. Its run replay and literal product evidence need readable time, cost and status values. The workflow remains the principal visual.

These are the justified exceptions to shared layout roles:

| Page | Exception | Reason |
| --- | --- | --- |
| Home | Eight sequential scenes, its accepted hero type scale, and one-time illustration motion | The homepage communicates the product story as a sequence rather than a single capability proof. Its scene headings need their own tablet interpolation. |
| Meaning | Overlapping source and selected-Outcome cards | Their relationship is the first proof; do not flatten them into a generic evidence grid. |
| Knowledge Discovery | Original cluster capture plus a separate mobile crop and full-size inspection path | The selected relationship and its provenance need different reading scales. |
| Organizational Memory | The opening source-to-consumer diagram | Its vertical stack explains retention; the later evidence sections do not inherit a viewport-height requirement. |
| Quality & Control | Compact proof sections and a layered hero illustration | Several controls need concise, successive examples; illustration depth must not distort literal evidence. |
| Shared Operations | Recorded workflow as the principal visual, with time/cost/status values and Inbox handoff | Operational proof depends on reading the actual run sequence and measurements. |

Page-specific artwork palettes, evidence-card grouping and nested interface details may vary only as needed to realize the corresponding exception above. They must retain shared typography, action, content and evidence rules. All other wording, qualifications, routes and motion follow the shared rules unless listed as a page-specific exception.

## Review scope

The design review covered all six routes at **390 × 844, 440 × 956, 768 × 1024, 1024 × 768 and 1440 × 900**, plus **320 × 720**. Archived review notes and screenshots are kept locally in `zarchive/review-materials/`. Screen-reader behavior and real-device performance still require direct testing.
