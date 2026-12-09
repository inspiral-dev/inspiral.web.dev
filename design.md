# Inspiral public website design system

**Status:** Implemented as the four-page private-preview baseline on 9 December 2026. Shared rules below are implementation decisions, not prior site-wide approvals. The Home frame values remain approved only for the elements shown in Direction A. All four routes remain unpublished; this document does not change publication status.

## Source boundaries

- [Product Intent](https://chatgpt.com/space/page_c72ddc5389f48191b89177b7163932f1) and the [Claims and Evidence Register](https://chatgpt.com/space/page_13e60da9f4a481918adeead3440b7df5) govern meaning, claims and qualifications. The [Sitemap](https://chatgpt.com/space/page_608515de87cc8191a9d88cec24e49ffc) and [implementation plan](docs/inspiral-web-implementation-plan.md) govern routes and available destinations.
- The [Home](https://chatgpt.com/space/page_0ace68eb26008191a905634402db0265), [Meaning](https://chatgpt.com/space/page_2bddb5420b20819187237a70fcdb5d13), [Knowledge Discovery](https://chatgpt.com/space/page_79ca5849d8d0819196af1910c616b52a), and [Organizational Memory](https://chatgpt.com/space/page_25464f1ee91081918ebf5760eaac70d5) storyboards govern their respective stories, order, examples and motion.
- Direction A [mobile](https://www.figma.com/design/WzrowW1AG7OyBaQKLdHhr0?node-id=3-15) and [desktop](https://www.figma.com/design/WzrowW1AG7OyBaQKLdHhr0?node-id=3-154) frames govern only the Home elements they show. Code records implementation, not approval. Do not present status such as **Valid**, **Accepted** or **Completed** as human approval.

## Shared implementation rules

These choices are implemented for private preview across Home, Meaning, Knowledge Discovery and Organizational Memory:

| Role | Working value |
| --- | --- |
| Display and wordmark | Newsreader, weight 600 |
| Body and controls | DM Sans, weights 400–700 |
| Detail H1 / H2 | `clamp(36px, 5vw, 64px)` / `clamp(28px, 3.4vw, 44px)`; Newsreader, tight leading |
| Home approved headings | H1 36 px mobile / 62 px desktop; Meaning H2 27 px / 44 px, preserved as framed |
| Body | 16 px base; 1.55 line-height, with smaller sizes only for captions, labels and dense evidence |
| Core colors | Paper `#fffefa`; ink `#141c1f`; muted `#596366`; divider `#d1d6d4`; teal action `#1f6b5e` |
| Surfaces | Paper `#fffefa`; white cards `#fff`; soft `#f2f5f3` and accent `#eaf4f1` fills |
| Layout | 1200 px detail content cap; fluid page gutters; content-led sections; detail layouts collapse at 760 px; compact navigation below 1100 px |
| Components | One header and Product menu; 56 px minimum pill actions; 1 px dividers; 16 px large-card radius; teal links; visible 3 px blue keyboard focus |

The tokens are in [global.css](src/styles/global.css). Shared styles establish a consistent reading and navigation system while page styles retain their storyboard-specific composition. The Product menu is an overlay below the stable header: it does not shift the page, and its small-screen panel stays within the viewport and scrolls when needed. Existing route availability and overview labels remain governed by the implementation plan.

## Page-specific composition

- **Home:** Keep its eight-scene sequence, accepted Hero arrangement, 900 ms one-time settling motion and Meaning illustration pause control. Preserve exact Direction A type and color values for the elements in those frames; interpolate the Home H1 and Meaning H2 between those frame sizes at tablet widths. Story-scene artwork, illustration colors and lower-scene layouts remain specific to Home.
- **Meaning:** Keep the source and selected Outcome together in the opening, then Lineage, possible reuse and secondary run evidence. The paired source/Outcome cards and their wording hierarchy are specific to this story.
- **Knowledge Discovery:** Keep the recorded Explain finding, authority boundary and Capability → HAS CLAIM → Claim together. The original desktop capture and two original mobile crops remain distinct evidence assets; do not redraw them. Keep scope and run evidence secondary.
- **Organizational Memory:** Keep the two retained starting choices, their evidence, task fit and possible reuse in storyboard order. The two-choice opening, relationship treatment and status hierarchy are specific to this page.

Artwork palettes, evidence-card grouping and nested interface details can vary when they serve these examples. They use the shared ink, muted text, divider and action roles where applicable. Do not alter wording, qualifications, routes, publication gates or motion behavior as a visual-system change.

## Review scope

The private-preview implementation was reviewed at **390, 1024 and 1440 px**, including Product navigation closed and open. Review covers heading wrap, page gutters, menu stability, overflow, focus and reduced-motion handling. These checks are visual implementation feedback, not publication approval. Public-display clearance for source text and product captures remains separate.
