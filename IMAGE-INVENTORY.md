# Images used by the six routes

Active route assets only. Sizes are on-disk source sizes; dimensions are intrinsic pixels for raster files and viewBox units for SVGs. Meaning, Knowledge Discovery, Quality & Control, and Shared Operations serve product captures as WebP from static endpoints. Astro optimizes the Organizational Memory hero WebP sources at build time. Unused PNG originals are archived locally in the ignored `zarchive/unused-png-originals/` folder and are excluded.

| Route | File | Format | Dimensions | Size |
| --- | --- | --- | ---: | ---: |
| Home | `src/assets/hero-foundation.svg` | SVG | 390 × 342 | 7.6 KiB |
| Home | `src/assets/meaning-cycle.svg` | SVG | 900 × 620 | 9.8 KiB |
| Home | `src/assets/knowledge-discovery-cycle.svg` | SVG | 720 × 620 | 7.1 KiB |
| Home | `src/assets/organizational-memory.svg` | SVG | 1024 × 1340 | 7.9 KiB |
| Home | `src/assets/organizational-memory-mobile.svg` | SVG | 342 × 535 | 7.2 KiB |
| Home | `src/assets/ai-agent-conversation.svg` | SVG | 400 × 666 | 6.5 KiB |
| Home | `src/assets/ai-agent-conversation-tall.svg` | SVG | 400 × 760 | 6.6 KiB |
| Home | `src/assets/knowledge-explorer-workspace.svg` | SVG | 1440 × 635 | 4.9 KiB |
| Home | `src/assets/knowledge-explorer-mobile.svg` | SVG | 360 × 300 | 4.2 KiB |
| Home | `public/images/controlled-ai-work.svg` | SVG | 720 × 480 | 3.6 KiB |
| Meaning | `private-assets/meaning/passage-rows.webp` | WEBP | 922 × 442 | 11.9 KiB |
| Meaning | `private-assets/meaning/lineage.webp` | WEBP | 744 × 772 | 44.9 KiB |
| Meaning | `private-assets/meaning/retained-outcome.webp` | WEBP | 1148 × 248 | 6.6 KiB |
| Meaning | `private-assets/meaning/meaning-workflow.webp` | WEBP | 510 × 618 | 10.9 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/cluster-list-light.webp` | WEBP | 850 × 775 | 25.7 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/cluster-detail.webp` | WEBP | 1340 × 359 | 18.0 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/03-path.webp` | WEBP | 1036 × 100 | 5.4 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/03-capability.webp` | WEBP | 1280 × 310 | 16.8 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/02-claim.webp` | WEBP | 1280 × 326 | 17.4 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/selected-cluster-row.webp` | WEBP | 811 × 169 | 9.1 KiB |
| Knowledge Discovery | `private-assets/knowledge-discovery/05-workflow.webp` | WEBP | 1000 × 800 | 15.3 KiB |
| Organizational Memory | `src/assets/org-memory-hero-desktop.webp` | WEBP | 756 × 502 | 37.9 KiB |
| Organizational Memory | `src/assets/org-memory-hero-mobile.webp` | WEBP | 756 × 502 | 27.2 KiB |
| Quality & Control | `src/assets/quality-control-lens.svg` | SVG | 520 × 290 | 1.2 KiB |
| Quality & Control | `private-assets/quality-control/structural-validation.webp` | WEBP | 358 × 104 | 4.6 KiB |
| Quality & Control | `private-assets/quality-control/semantic-validation.webp` | WEBP | 358 × 104 | 4.3 KiB |
| Quality & Control | `private-assets/quality-control/evidence-supported.webp` | WEBP | 295 × 38 | 2.5 KiB |
| Quality & Control | `private-assets/quality-control/qualification-sufficient.webp` | WEBP | 329 × 38 | 2.8 KiB |
| Quality & Control | `private-assets/quality-control/review-inbox.webp` | WEBP | 331 × 52 | 2.6 KiB |
| Shared Operations | `src/assets/shared-operations-workflow.svg` | SVG | 900 × 600 | 2.5 KiB |
| Shared Operations | `private-assets/shared-operations/inbox-finding.webp` | WEBP | 538 × 100 | 6.0 KiB |
| Shared Operations | `private-assets/shared-operations/cancelled-status.webp` | WEBP | 185 × 50 | 1.3 KiB |
| Shared Operations | `private-assets/shared-operations/performance-elapsed.webp` | WEBP | 2216 × 960 | 27.2 KiB |
| All six routes | `public/favicon.svg` | SVG | 64 × 64 | 172 B |

**Total: 34 active images used by the six routes, including the shared favicon.**

## Inventory notes

- No active page/component image reference uses `.png`. Unused PNG originals are kept locally under the ignored `zarchive/unused-png-originals/` folder.
- The Meaning hero uses the authentic passage-list capture as WebP; the passage detail and selected Outcome are HTML/CSS, so they need no additional image payload.
- The Organizational Memory hero is currently a WebP illustration, not a product capture. It is the clear candidate to redraw as SVG.
- Astro emits the Organizational Memory source WebPs as optimized WebPs: desktop 24.0 KiB and mobile 17.0 KiB in the current build. The table records the source WebP sizes.
