# WP-WEB-05 — final Home review packet

**Reviewed:** 9 December 2026. **Code revision:** `b926b8f` (private-review build). **Status:** implementation and automated review complete; Home design accepted by the user for the next detail-page design pass. This packet reviews Home only. It does not approve claims, assets for public display, or publication.

## Comparison and current layout

The frozen [Direction A mobile frame](review-evidence/direction-a-mobile-390.png) and [desktop frame](review-evidence/direction-a-desktop-1440.png) were read directly from the Figma file for this review. The [8 December before capture at 390 px](review-evidence/home-before-390x844.png) and [1440 px](review-evidence/home-before-1440x844.png) preserve the earlier implementation. Those before captures did not load every lazy image, so they are visual history, not a complete image-loading baseline. The current full-page captures are [390 × 844](review-evidence/home-final-390x844.png) and [1440 × 844](review-evidence/home-final-1440x844.png).

The designed-frame typography and colours are present: Newsreader SemiBold at 36/62 px for the mobile/desktop Hero heading and 27/44 px for Meaning, with DM Sans for supporting copy. Both self-hosted font files loaded; their OFL licence files are present. The Hero/Meaning paper, ink, copy teal, body, and divider use the specified values. Mobile headline, intro, and Meaning heading begin at the designed 24 px gutter. The current Hero artwork, principle line, CTA, and Meaning entry differ from the frozen coordinates by later user direction: the mobile Hero fills the first screen, uses a larger three-sheet SVG, and puts the principle line above the CTA; desktop uses a larger SVG, puts the CTA below the headline, centers the principle line near the divider, and begins Meaning after the first screen. The Hero SVG and its one-time settling motion replace the frozen raster illustration. The visible Meaning caption was removed while its accessible explanation remains in HTML. Lower Home sections have no selected Direction A frames and remain visual proposals.

| Section height, excluding site header | 390 × 844 | 1440 × 844 |
| --- | ---: | ---: |
| Hero | 784 px | 760 px |
| Meaning | 554 px | 551 px |
| Knowledge Discovery | 787 px | 792 px |
| Organizational Memory | 810 px | 754 px |
| Knowledge Explorer | 645 px | 823 px |
| AI Agent | 834 px | 879 px |
| Controlled AI Work | 635 px | 586 px |
| Shared Operations | 526 px | 552 px |

At both reference sizes, the Hero plus header ends exactly at the first screen boundary. At 440 × 956 the Hero is 896 px below the 60 px header; at 1024 × 768 it is 708 px below the 60 px header; at 1440 × 900 it is 816 px below the 84 px header. Meaning does not enter the desktop first screen. The CTA is visible in each checked Hero. The desktop principle line is centered and 24 px above the divider; the mobile line stays above the CTA. The additional [440 px](review-evidence/hero-440x956.png), [1024 px](review-evidence/hero-1024x768.png), and [1440 × 900](review-evidence/hero-1440x900.png) captures show those states.

The current desktop [Memory](review-evidence/organizational-memory-desktop.png) and [Agent](review-evidence/ai-agent-desktop.png) copy begins beside the first meaningful artwork, without clipping the source row or completed chat. The [Explorer](review-evidence/knowledge-explorer-desktop.png) SVG is fully visible within its panel: its current viewBox is `0 220 1440 635`, rendered at 974 × 430 px (matching the about 2.27:1 ratio), with no container crop or letterboxing. The implementation plan's old 1440 × 900 ratio was corrected to describe this current asset. The Agent's complete answer, Formula cluster, source, and composer are visible at mobile and desktop widths. The “Across all Inspiral work” cue appears at the beginning of Controlled AI Work; the [desktop transition capture](review-evidence/controlled-ai-work-desktop.png) and full-page captures show its relation to the preceding Agent reply and following Shared Operations scene.

## Playback and functional checks

- At 390 and 1440 px, the Hero sheet and bracket animations resolve in 900 ms; reduced motion disables that movement. Discovery, Memory, Explorer, and Agent each started on entry and held the completed state after leaving mid-beat. Reduced motion and JavaScript-disabled checks showed the completed content from the start. The Meaning loop has a visible pause control in normal motion and no control in reduced motion.
- The mobile menu opens from its button, focuses Product, closes on Escape with focus returned to the button, and closes when a section link is chosen. The Hero CTA reaches `#meaning`. All in-page anchor targets exist. The skip link is first in keyboard order. No detail-page links or submission controls were exposed.
- Both raster images loaded. No page/console/HTTP errors were observed. Document width equaled viewport width at 390, 440, 1024, and 1440 px. The full-page captures include the final illustration states and the loaded lower-section images.
- The 1024 px layout stacks tall artwork below copy: Memory is 1,477 px and Agent is 1,568 px at 1024 × 768. Both have complete content and generous padding. This is a remaining responsive rhythm proposal for human review, not a clipping or horizontal-overflow failure.

## Build and audit

`pnpm build:review` passed and generated only the Home page route. Fresh Lighthouse 13.7.0 checks against the local static review build scored **100 Performance, 100 Accessibility, and 100 Best Practices** on both mobile and desktop. SEO scored **63** on both because the private review intentionally uses `noindex,nofollow`. Mobile LCP was 1.05 s, CLS 0, TBT 0 ms; desktop LCP was 0.28 s, CLS 0.0007, TBT 0 ms. The full JSON reports are in ignored local `artifacts/lighthouse/wp-web-05-final-{mobile,desktop}.json`; the scores and measurements are retained here for the review record. Lighthouse is an automated audit, not a substitute for visual or assistive-technology acceptance.

## Acceptance decision

The user first accepted the current Hero on 9 December 2026 (“i am ok with current hero page”), then confirmed the Home review and directed work to proceed (“i confirme and proceed”). This accepts the reviewed Home as the design baseline for WP-WEB-06. The 1024 px stacked rhythm and lower-scene visual choices remain recorded review observations; they do not block this design pass. Public release has separate claims, clearance, enquiry, and production gates.
