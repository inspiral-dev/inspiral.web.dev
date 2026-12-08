# WP-WEB-04 — Home private review

**Status:** WP-WEB-04 implemented for private review. WP-WEB-05 visual corrections implemented and verified; human Home acceptance is pending.  
**Reviewed:** 8 December 2026.  
**Preview:** `http://localhost:4321/` (Astro dev) or `http://127.0.0.1:8765/` (static review build).

## Scope delivered

- Astro and TypeScript static site foundation, with one route: `/`.
- All eight Home scenes in storyboard order, followed by the copy-only contact section. Core explanations, examples, source labels and limitations are HTML text; no article content, article routes, or product detail routes are present.
- Shared responsive header and footer. Home navigation exposes working in-page destinations only. The mobile menu opens by button, moves focus to its first link, closes on selection or Escape, and returns focus to its toggle after Escape.
- Formula Specification remains the selected Meaning source and the stable example through Discovery, Memory, Knowledge Explorer, and the illustrative AI Agent response. The example does not claim a live integration or guaranteed answer.
- The contact section asks what the visitor wants to achieve and how to reply. It contains no form, input, submit control, or delivery handler; its notice says submissions are not accepted.
- Private review metadata is `noindex,nofollow`. The publication manifest records Home as implemented for preview but not published, with claim review and clearance approvals still false. The production build remains gated.
- The build checks every generated HTML route against the manifest's eligible route set and scans output HTML for private editorial approval markers. A temporary, unapproved `/meaning` route was added for a negative-case build; the audit failed with `/meaning` excluded, then the fixture was removed and the clean Home build passed.

## Responsive, motion, and accessibility review

- Rendered and inspected at 390 × 844 and 1440 × 844 CSS pixels. The 390 px hero keeps the headline, supporting copy, approved hero artwork, accountability line, and CTA in the opening viewport. As directed, the hero art acts as a visual overview; its small labels are not relied on for explanation.
- Checked section navigation and the full scroll sequence through Meaning, Discovery, Memory, Explorer, Agent, Controlled AI Work, Shared Operations, and Contact. The Formula example remains consistent and pending detail routes are absent.
- Tested mobile navigation with keyboard focus and Escape. Lighthouse found no accessibility failures after the focus, contrast, and SVG accessibility fixes.
- Emulated `prefers-reduced-motion: reduce` in Chrome DevTools. The illustrations settle to static states; the Meaning illustration defaults to Formula Specification and the pause control is hidden in the reduced-motion state. Reduced motion also disables smooth scrolling.
- The site content is present in static HTML. JavaScript is limited to mobile navigation, viewport-aware illustration lifecycle, the Meaning pause control, and the illustrative Test selection affordance.
- Images loaded in the rendered page. Local WebP derivatives reduce raster transfer size; the older PNGs remain as fallbacks. There are no runtime requests to the storyboard repository.

## Lighthouse and build evidence

Lighthouse 13.7.0 ran against the static private-review build. Scores below are mobile / desktop:

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 63 | 63 |

Mobile LCP was 1.3 s, CLS 0, and TBT 0 ms; desktop LCP was 0.3 s, CLS 0, and TBT 0 ms. Lighthouse's SEO crawlability finding is expected because the private preview is intentionally `noindex,nofollow`. The cache and render-blocking observations reflect the local Python preview server and its static stylesheet response; deploy configuration and production measurements are outside this packet. The mobile image-resolution insight also reflects the approved frozen hero artwork's 390 px source dimensions; a 2× WebP derivative preserves the artwork and proportions but cannot restore detail absent from the source.

- `pnpm build:review` passes and emits only `/index.html` as a page route.
- `pnpm build` is intentionally blocked because Home still lacks current publication, claims, and clearance approval.
- Lighthouse reports: [`home-mobile.json`](../artifacts/lighthouse/home-mobile.json) and [`home-desktop.json`](../artifacts/lighthouse/home-desktop.json).
- Lighthouse viewport captures: [`390 px`](../artifacts/screenshots/home-390-review.jpg) and [`1440 px`](../artifacts/screenshots/home-1440-review.jpg). Lighthouse stores these captures as small previews; use the local preview for a full-resolution visual review. The interactive Chrome review screenshots were also inspected during this turn.

## Asset and design review notes

- The hero uses a crop of the current approved frozen 390 px storyboard image, removing surrounding page chrome and copy. The older 941 px-wide `mobile-hero-apps-agents.png` includes the headline and CTA in the image and omits the current Organizational Memory bracket; it was not used for the page hero because the current storyboard and frozen Figma frame govern.
- The mobile Meaning view uses the approved static Formula Specification state so its four meanings remain legible. Desktop uses the original animated vector. Other source states are not cycled on mobile in this increment.
- Local storyboard vectors are used for Meaning, Discovery, Organizational Memory, Knowledge Explorer and the AI Agent scene. The mobile Explorer SVG now takes the canonical Formula cluster geometry from the original Knowledge Explorer storyboard SVG and arranges that cluster beside a reserved selected-item pane. The original 1440-unit workspace is not scaled wholesale into 390 px. The mobile pane reveals its Test details after the pointer selection and holds them. Control and Shared Operations use cropped local artwork, with WebP derivatives for modern browsers.
- Georgia headings, Arial body text, the off-white/ink/teal palette, spacing, section cards, and the temporary monogram favicon are implementation proposals based on Direction A Editorial. WP-WEB-03 is still partially complete; WP-WEB-05 should review these choices before they are treated as a website design system.
- The approved hero crop has a 390 px source width. Its interpolation to a 2× WebP helps high-density rendering but does not add image detail. The tiny layer labels can remain an overview at 390 px as the user directed.

## Direction A comparison findings

Compared the pre-correction WP-WEB-04 render against the selected mobile and desktop frames on 8 December 2026. The Home story and approved artwork were consistent, including Formula Specification as the sole active source and its four separate meanings. The baseline implementation's typography and geometry diverged from the designed frames:

- The frames specify Newsreader and DM Sans; the current CSS uses Georgia and Arial. The mobile Meaning heading currently resolves to a 40 px minimum rather than 27 px; desktop resolves to 72 px rather than 44 px. The title consequently wraps to three mobile lines and four desktop lines instead of the two lines in each reference frame.
- The 390 px hero artwork is inset within the page gutter; the frame uses a full-bleed 390 × 342 crop. Current mobile content inset is 18 px rather than 24 px. The mobile navigation uses a bordered circular icon where the frame shows a plain “Menu” label.
- At 1440 px, the hero artwork is smaller and lower than the frame, and the CTA is wider and lower. At both sizes the implemented hero's viewport-height layout places the CTA lower than in the reference composition.
- The desktop Meaning copy and diagram remain side by side, but the oversized heading and larger section gap disrupt the target hierarchy. The implementation adds an explanatory caption below the diagram that is absent from the frame; its final placement needs review alongside the crawlable explanation requirement.
- The desktop navigation's current in-page labels differ from the frame's “Product” and “How it works.” Any label/destination adjustment must preserve the plan's rule that all shown links work in this Home-only milestone.
- In the supplied desktop Memory and Agent captures, tall artwork starts much higher than the vertically centered copy. This makes source icons/chat chrome appear before the section heading and explanation. WP-WEB-05 now calls for top-aligning copy with the first meaningful artwork content.
- The Explorer SVG source has a 1440 × 900 viewBox (1.6:1). Playwright reports its desktop image uses `object-fit: contain` in a 2.2:1 slot, so it is not cropped; the letterboxing makes the interface smaller. WP-WEB-05 now calls for checking a more legible responsive slot while preserving the complete image and aspect ratio.
- Explorer, Memory and Agent lower-page headings/eyebrows still need visual review. Their sizes are proposals because those scenes have no corresponding selected Figma frames.

These were design-alignment findings, not story or claim changes. Lower Home sections have no matching Figma frame and remain visual proposals. The corrections and verification are recorded below.

## Next

Review the corrected Home and record human design acceptance under WP-WEB-05. Lower sections without Figma frames remain proposals. Claims approval, asset clearance and publication remain separate release gates. Keep detail pages and WP-WEB-09 article infrastructure out of this milestone.

## WP-WEB-05 — Direction A correction pass

**Implemented and verified:**

- Self-hosted Newsreader SemiBold and DM Sans with their OFL license files. Applied Direction A's frame-specific colours and typography only to the hero, Meaning section and navigation.
- Matched the 390 px nav, hero headline, intro, full-bleed approved artwork, accountability line, CTA, divider and Meaning section to the recorded geometry. Key positions are within 2 px of the frame targets; the 340 × 254 Meaning crop retains Formula Specification as the only active source and the four meanings.
- Matched the 1440 px navigation, hero headline, intro, accountability line and CTA to the recorded geometry. Formula Specification remains the only active source in the Meaning diagram; the visible duplicate caption is now screen-reader text while the explanation remains crawlable HTML.
- Top-aligned Organizational Memory copy with its illustration and removed the default figure margin that offset AI Agent copy. The complete source images remain in view.
- Changed the desktop Explorer slot to the SVG's 1.6:1 aspect ratio. The full artwork renders at 1086 × 679 px without cropping or side letterboxing. The hero selects its 780 px WebP for the 544 px desktop image.
- Added the planned Product disclosure menu with only working Home anchors. The mobile Menu opens with focus on Product; its sublinks work and Escape closes the menu. All visible fragment links resolve.

**Verification:**

- `pnpm build:review` passed. The publication audit verified the single Home route and private-marker exclusion; no detail routes were added.
- Playwright captured first-viewport and full-page renders at 390 × 844 and 1440 × 844, plus Meaning, Organizational Memory, Explorer and AI Agent sections. Files are in [`artifacts/playwright-review/wp-web-05/after/`](../artifacts/playwright-review/wp-web-05/after/); pre-correction captures are in `before/`. Measurements are in [`metrics.json`](../artifacts/playwright-review/wp-web-05/after/metrics.json) and breakpoint checks in [`viewport-checks.json`](../artifacts/playwright-review/wp-web-05/after/viewport-checks.json).
- Checked widths 320, 390, 760, 899, 900, 1024, 1099, 1100 and 1440 px: no horizontal overflow, missing anchors, page errors or failed requests. Both local fonts loaded. Reduced-motion mode disables smooth scrolling and hides the Meaning pause control. Keyboard navigation opens Product, follows its links and closes on Escape; the Home CTA and section transitions were checked at phone and desktop sizes.
- Lighthouse on the static review build: mobile and desktop Performance, Accessibility and Best Practices scored 100. Mobile LCP was 1.5 s, CLS 0.042, TBT 0 ms; desktop LCP was 0.4 s, CLS 0.007, TBT 0 ms. SEO scored 63 because the private review build intentionally uses `noindex,nofollow`; this is expected before public release. Reports: [`mobile`](../artifacts/lighthouse/wp-web-05-mobile.json) and [`desktop`](../artifacts/lighthouse/wp-web-05-desktop.json).

Human review is still required for the finished Direction A frames and the visual proposals in unframed lower sections. This implementation pass did not change the storyboard, claims or publication status.

## Storyboard correction follow-up

- Replaced the embedded full-page Explorer mock with a derived workspace SVG and one responsive Explorer scene. The desktop artwork now shows the cluster beside its selected Test details. The mobile scene keeps the graph and Formula Specification source together in two panes. The selection cue plays once and settles to the selected state.
- Restored the 12-second Meaning source cycle at mobile widths. Formula opens the sequence, followed by Supplier and Cyber. The Formula static state remains the reduced-motion view.
- Scene playback now starts when the illustration centre enters the viewport. Leaving Discovery, Memory, Explorer or Agent mid-beat settles its final state. Memory completes its 8-second emphasis and Agent completes its 4-second reply before holding.
- Corrected the hero's Quality and Validation wording, updated its illustration alt text to the storyboard description, and added the Controlled AI Work eyebrow below “Across this work.”
- The private-review build passed. Fresh complete-page screenshots at 390 × 844 and 1440 × 844 are in [`storyboard-fixes/`](../artifacts/playwright-review/wp-web-05/storyboard-fixes/). Both rendered widths had no horizontal overflow or page errors. A mobile playback check observed Supplier active, Discovery settling on departure after playback began, and Explorer holding the selected state.
- Desktop viewport follow-up: Organizational Memory now fits its complete three-source illustration and caption beside the copy at 1440 × 844 (art y=129–802). Explorer now places its complete selected-Test workspace directly below its heading at the same viewport (panel y=368–833). Both remain within the viewport without horizontal overflow. See the individual viewport screenshots in `storyboard-fixes/`.
- The AI Agent uses the same storyboard chat SVG on mobile and desktop. Per the user's direction, the visible eyebrow is **AI Agent** without “illustrative example”; the conditional integration wording remains in the caption. At 390 px, the chat is 342 px wide; at 430 px, it is 382 px wide, both with 24 px side margins. SVG text sizes, node sizes and graph scale were not reduced. The heading, caption, full chat, source and composer appear together in each 844 px viewport. See the latest 390 px and 430 px captures in the width follow-up below and the [`1440 px`](../artifacts/playwright-review/agent-expanded-1440.png) capture.
- The mobile and desktop animation types the question, briefly shows thinking, and reveals the answer, Formula graph and source by about four seconds. Reduced motion and no-script show the complete reply immediately. The recorded evidence is in `artifacts/playwright-review/agent-full-viewport/`.
- Mobile anchor entry to `/#ai-agent` now aligns the section to the top of the viewport. Its former 88 px scroll offset clipped the composer despite the fitted artwork; direct-link captures at 390 and 430 px show the entire frame.

- Knowledge Explorer mobile follow-up: the visible eyebrow matches storyboard copy, **Knowledge Explorer**. Its 390 × 844 scene occupies one full viewport, with the derived source SVG at x=24–366 and y=393–681; the following AI Agent scene begins at y=844. The SVG retains the source cluster geometry and its three relationships, with a reserved details pane. Pointer selection, details reveal and held state were observed; reduced motion and no JavaScript display the selected state immediately. Screenshots: [`390 px`](../artifacts/playwright-review/explorer-final-390.png), [`430 px`](../artifacts/playwright-review/explorer-430.png), [`desktop`](../artifacts/playwright-review/explorer-final-1440.png), and [`click beat`](../artifacts/playwright-review/explorer-click-final.png). The mobile workspace chrome and panel positions are a responsive adaptation of the original desktop SVG.

- Explorer visual correction (8 December 2026): the user supplied a Formula-cluster reference with one Test circle. The website now removes the additional selection ring in mobile and desktop Explorer, while keeping the pointer selection and detail reveal. The mobile divider and details moved left without changing node geometry; Playwright measured 12.3 px of space after “Specification” and 13.2 px after “Selected: Test” at 390 px. At 360, 375, 390 and 430 px, no right-pane text overflow or page overflow was observed. The 390 px scene remains 844 px high. Updated captures: [`390 px`](../artifacts/playwright-review/explorer-single-test-390.png) and [`1440 px`](../artifacts/playwright-review/explorer-single-test-1440.png). This single-circle choice follows the user reference in place of the storyboard text that calls for a separate selection ring.

- AI Agent mobile width follow-up (8 December 2026): removed the old 342 px cap for phones wider than 390 px, with the chat now filling the 382 px content width at 430 px. The heading uses the full text column and wraps to two lines. At 390 × 844 the art occupies y=192–762; at 430 × 844 it occupies y=200–836, including the composer. Both viewports have 24 px side margins and no horizontal overflow. Reduced motion and no JavaScript show the complete reply. Updated captures: [`390 px`](../artifacts/playwright-review/agent-expanded-390.png) and [`430 px`](../artifacts/playwright-review/agent-expanded-430.png).
- Organizational Memory mobile correction (8 December 2026): the initial responsive version arranged sources beside clusters, diverging from storyboard Viewport 04. The corrected SVG reuses the original artwork elements with all three source icons across the top, Cyber above-left, Formula in the middle, and Supplier below. The written storyboard's nonlinear Formula graph, staggered six-object Supplier chain and graphite relationship links are preserved. Mobile playback emphasizes only the grey source routes in Formula → Cyber → Supplier → Formula order; all source and cluster groups keep their colors and visibility. The extra visible illustration caption is hidden on mobile. At 390 × 824 the art fills 342 × 535 px; at 440 × 956 it fills 392 × 613 px. Both sections fill the viewport with 24 px side margins and no horizontal overflow. The desktop SVG is unchanged. Captures: [`390 px`](../artifacts/playwright-review/memory-storyboard-fixed-390x824.png), [`440 px`](../artifacts/playwright-review/memory-storyboard-fixed-440x956.png), and [`1440 px`](../artifacts/playwright-review/memory-storyboard-fixed-1440x844.png).
- Organizational Memory geometry follow-up (8 December 2026): Playwright bounds showed the earlier Formula and Supplier source names only 5.4 px apart, Ingredient wider than its circle, Cyber labels overlapping their circles, and Supplier lineage ending 25.6 px from its boundary. The final mobile SVG measures 14.4 px between those source names at 390 px; Ingredient fits its circle; Cyber labels clear their circles by 6 px; and all three lineage routes reach their boundaries within 1 px. Cyber is aligned to the x=24 px artwork edge. Supplier now follows the written storyboard's high Shipment, low Ingredient, high Supplier arrangement, with 7–13 px from nodes to labels. The Astro review build passes, with no overflow at 360, 375, 390 or 440 px. Formula → Cyber → Supplier → Formula route focus and no-JavaScript settled state were checked. Updated captures: [`390 px`](../artifacts/playwright-review/memory-final-390x824.png) and [`440 px`](../artifacts/playwright-review/memory-final-440x956.png). The storyboard CTA remains omitted in this Home-only review because its planned `/organizational-memory` destination is not yet implemented, as required by the implementation plan's stage map.
- Organizational Memory boundary correction (8 December 2026): the Risk label and one Control corner fell outside the purple Cyber cluster; the Supplier circle protruded through the blue cluster. The adjusted purple outline encloses both labels, and the Supplier node and relation endpoint sit inside the existing blue outline. At 390 px, Risk has 5.8 px clearance from purple, Supplier's orange node has 4.9 px clearance from blue, and the Supplier Ingredient label has 5.6 px clearance. Playwright perimeter sampling found all Cyber labels and all six Supplier nodes plus labels inside their boundaries at 360, 390 and 440 px. No horizontal overflow; the Astro review build passed. Captures: [`390 px`](../artifacts/playwright-review/memory-contained-390x824.png) and [`440 px`](../artifacts/playwright-review/memory-contained-440x956.png).

- Tall phone AI Agent correction (8 December 2026): at the user's 440 × 956 device size, the compact chat left 118 px unused below its outer frame. A taller responsive variant of the same SVG extends the white chat frame and positions the message composer near its bottom; the answer, Formula cluster, source, typography and graph scale remain the same. The chat now uses 392 px of the 440 px viewport with 24 px side margins and ends at y=946. Shorter 390 × 844 and 430 × 844 viewports retain the compact artwork. The review build and no-overflow checks passed. See [`440 × 956`](../artifacts/playwright-review/agent-tall-440x956.png).
