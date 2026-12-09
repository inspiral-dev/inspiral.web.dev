# Inspiral Public Website — Implementation Plan

**Status:** WP-WEB-01 baseline recorded with publication and provenance gates open; WP-WEB-02 design review delivered and Direction A Editorial selected; WP-WEB-04 Home implemented for private review; WP-WEB-05 Home design accepted for the next detail-page design pass; WP-WEB-06 Figma frames delivered for review, website implementation pending.
**Date:** 9 December 2026
**Repository:** `inspiral-web`  
**Packet prefix:** `WP-WEB`  
**Current authorized work:** Design the standalone Meaning detail page in Figma at 390 px and 1440 px using the recorded Outcome, Lineage, and Meaning run captures. Website implementation, public publication, and deployment are separate follow-ups.

## 1. Objective and delivery boundaries

Build an editorial, mobile-first public website explaining Inspiral as a product that develops reusable business meanings and researches knowledge in context. Preserve sources, conditions, qualifications and consumer responsibilities throughout the story.

The next implementation increment covers Home, Meaning, Knowledge Discovery and Organizational Memory. Home includes all eight storyboard scenes. Use the knowledge, Quality & Control and Shared Operations detail pages remain pending. Reserve their routes without publishing empty pages or inventing their copy.

Specify the future article architecture now, but defer its implementation to a later increment. The four-page release does not build the article collection, article layout, article index/routes or article-specific tests, and creates or publishes no articles. Retain the schema, stable-slug and publication-policy requirements in WP-WEB-09 as the future implementation contract. The product-page publication gate remains in scope for WP-WEB-04.

The first design review has been delivered in Figma. The user selected Direction A Editorial as the working Home design and refined its mobile and desktop frames. The first implementation milestone is now the **rendered responsive Home page with shared navigation**. Figma governs the visual direction for the designed frames; the Home storyboard governs the remaining scenes' story, copy and animation. Since a complete eight-scene design specification is not yet recorded, scene-level visual decisions beyond the designed frames remain proposals and must be recorded for review rather than treated as approved system decisions. Review the complete rendered Home at 390 px and 1440 px before building detail pages.

## 2. Source authority

| Source | Authority |
| --- | --- |
| [Product Intent](https://chatgpt.com/space/page_c72ddc5389f48191b89177b7163932f1) | Product meaning, capability relationships and scope. |
| [Public Claims and Evidence Register](https://chatgpt.com/space/page_13e60da9f4a481918adeead3440b7df5) | Permissible claims, evidence maturity and qualifications. |
| [Sitemap & Navigation](https://chatgpt.com/space/page_608515de87cc8191a9d88cec24e49ffc) | Full route map, navigation, FAQs and acceptance requirements. |
| [Home Website Storyboard](https://chatgpt.com/space/page_0ace68eb26008191a905634402db0265) | Eight-scene sequence, copy, objects, continuity and playback. |
| [Meaning Website Storyboard](https://chatgpt.com/space/page_2bddb5420b20819187237a70fcdb5d13) | Independent meaning, source, assessment and reuse story. |
| [Knowledge Discovery Website Storyboard](https://chatgpt.com/space/page_79ca5849d8d0819196af1910c616b52a) | Recorded Explain finding, relationship, purpose and limits. |
| [Organizational Memory Website Storyboard](https://chatgpt.com/space/page_25464f1ee91081918ebf5760eaac70d5) | Later task, retained choices, inspection and task fit. |

These sources were read during the initial assessment. Refresh relevant source revisions when a packet begins; record material changes rather than silently replacing an accepted requirement.

The viewport mocks establish narrative, key objects and continuity. They do **not** approve website typography, interface colours, spacing, buttons or layout. Current storyboard requirements override older asset details. User instructions override conflicting mock styling.

## 3. Implementation constraints

1. Use Astro and TypeScript with static public HTML. Main explanations and FAQs must be readable without JavaScript.
2. Prefer CSS for presentation and animation. Browser JavaScript is limited to interactions and playback lifecycle that need it.
3. Do not introduce a frontend framework or animation library without an actual requirement.
4. Use natural vertical scrolling, content-driven section heights and one main idea per section. Do not lock scrolling or require animation completion.
5. Design at 390 px first and review at desktop. Preserve reading order rather than merely scaling a desktop composition down.
6. Keep source lineage visually distinct from researched relationships. A retained meaning can be reused without a knowledge cluster.
7. Preserve the same canonical Formula geometry across Home Discovery, Memory, Explorer and Agent scenes.
8. Clearly distinguish illustrative Formula/Cyber/Supplier scenes, recorded results, and possible later uses.
9. Do not equate storage, semantic acceptance, execution completion or human approval.
10. Copy only needed assets into this repository. No runtime or build dependency on the original repository or private Pages.
11. Keep internal evidence IDs, private links and editorial approval records out of public HTML, client bundles and search indexes.
12. Generate public routes and discovery surfaces only from approved publication state. Hiding a draft with CSS or `noindex` is insufficient.
13. Use Markdown by default. Use MDX only when a specific article needs an embedded component.
14. Do not create articles, pending detail-page placeholders, fictitious customer results or unsupported claims.
15. Keep each packet bounded and reversible. Record implementation, automated validation and human acceptance separately.

## 4. Architecture and ownership

| Layer | Responsibility |
| --- | --- |
| Astro pages | Static route composition and approved public content. |
| Shared layouts | Site shell, article layout, metadata, navigation and footer. |
| Presentation components | Narrative sections, figures, sources, findings, qualifications, FAQs and related links. |
| CSS tokens | Reviewed typography, colour roles, spacing, widths, focus and motion values. |
| TypeScript interaction modules | Menu behavior, viewport playback lifecycle, pause controls and optional progressive enhancement. |
| Article collection | Schema-validated Markdown/exceptional MDX with explicit permanent slugs. |
| Publication policy | One eligibility decision reused by routes, navigation, indexes, related links, feeds and sitemap. |
| Editorial records | Claim mapping, source revisions, evidence status, permissions and approval tied to content revision. |
| Local assets | Selected artwork, optimized derivatives, provenance and accessible descriptions. |

Astro components produce HTML without client hydration by default. Public content must not depend on client data fetching. Contact delivery can use a separately configured endpoint without making the site dynamically rendered.

Proposed implementation locations, to be created only when their packets begin:

- `src/pages/`: completed public routes and gated article route generation.
- `src/layouts/`: shared site and article layouts.
- `src/components/`: reusable semantic presentation and illustration components.
- `src/styles/`: approved tokens, global rules and responsive styles.
- `src/scripts/`: narrowly scoped interaction and playback logic.
- `src/content/articles/`: future article collection; no public articles in this increment.
- `src/content.config.ts`: collection definitions and schemas, aligned with the Astro version selected at implementation.
- `src/lib/`: route registry, publication policy and metadata helpers.
- `src/assets/`: website-owned assets processed at build time.
- `docs/`: plans, editorial mappings, source/asset provenance and review records; not deployed as public content.
- `tests/`: meaningful publication-policy, navigation, interaction and output checks.

Use a static host/CDN. Establish the canonical domain and hosting slash behavior before release. Retain the sitemap's capability routes; article canonical paths explicitly end in `/`.

## 5. Route and navigation contract

| Route | Increment state | Notes |
| --- | --- | --- |
| `/` | In scope | Eight scenes, then `#contact`. |
| `/meaning` | In scope | Example anchor `#meaning-example`. |
| `/knowledge-discovery` | In scope | Example anchor `#recorded-finding`. |
| `/organizational-memory` | In scope | Example anchor `#retained-work`. |
| `/use-the-knowledge` | Pending; not generated | Future `#knowledge-explorer` and `#ai-agent` sections. |
| `/quality-control` | Pending; not generated | Quality, Control & Human Accountability. |
| `/shared-operations` | Pending; not generated | No invented detail copy. |
| `/articles/` | Future index | Expose when approved articles exist. |
| `/articles/<slug>/` | Future article routes | Explicit immutable published slugs. |
| Privacy and Terms | Content/owner pending | Do not publish empty destinations. |

Desktop navigation: Inspiral home link, Product menu and How it works. Mobile presents the same available destinations vertically. How it works links to `/#meaning` from every page.

Full Product groups:

- Develop knowledge: Meaning; Knowledge Discovery.
- Retain and reuse: Organizational Memory; Use the knowledge.
- Control and operate: Quality & Control; Shared Operations.

**Interim navigation specification:** use the exact stage map below. The Home overview anchors `/#knowledge-explorer`, `/#ai-agent`, `/#controlled-ai-work` and `/#shared-operations` are website implementation additions, not destinations already approved in the source sitemap/storyboard. Review their placement and labels in WP-WEB-02/03. Each anchor targets its corresponding existing Home scene heading; it adds no new scene or capability copy. Do not silently substitute an overview behind a detail-page label.

### Stage-by-stage action map

“Omit” means render no button or link, including no disabled or placeholder control. Home scenes and their explanations remain visible. The final column activates each destination only after that page/anchor is implemented and publication-eligible; it does not authorize those later pages in this increment.

| Action/location | Home-only review (WP-WEB-04/05) | Four-page release | When remaining detail pages are eligible |
| --- | --- | --- | --- |
| Hero: See how it works ↓ | `/#meaning` | `/#meaning` | `/#meaning` |
| Meaning: Explore Meaning | Omit | `/meaning` | `/meaning` |
| Discovery: Explore Knowledge Discovery | Omit | `/knowledge-discovery` | `/knowledge-discovery` |
| Memory: Explore Organizational Memory | Omit | `/organizational-memory` | `/organizational-memory` |
| Explorer: Explore Knowledge | Omit | Omit | `/use-the-knowledge#knowledge-explorer` |
| Agent scene | No CTA; scroll to controls | No CTA; scroll to controls | No CTA; scroll to controls |
| Controls: See how AI work is controlled | Omit | Omit | `/quality-control` |
| Operations: Explore Shared Operations | Omit | Omit | `/shared-operations` |
| Contact entry: Discuss your use case | `/#contact`, copy-only review section | `/#contact`, tested working enquiry | Same tested enquiry |
| Organizational Memory primary reuse action | Page absent | **Knowledge Explorer overview** → `/#knowledge-explorer` | **Explore how people use it** → `/use-the-knowledge#knowledge-explorer` |
| Organizational Memory secondary agent action | Page absent | **AI Agent overview** → `/#ai-agent` | **Ask through an AI Agent** → `/use-the-knowledge#ai-agent` |

Navigation and footer destinations follow the same stages. Omit empty groups and article/legal links without eligible content.

| Navigation destination | Home-only review | Four-page release | Later eligible destination |
| --- | --- | --- | --- |
| Inspiral / Product overview | `/` | `/` | `/` |
| How it works | `/#meaning` | `/#meaning` | `/#meaning` |
| Meaning | **Meaning overview** → `/#meaning` | **Meaning** → `/meaning` | Same detail route |
| Knowledge Discovery | **Knowledge Discovery overview** → `/#knowledge-discovery` | **Knowledge Discovery** → `/knowledge-discovery` | Same detail route |
| Organizational Memory | **Organizational Memory overview** → `/#organizational-memory` | **Organizational Memory** → `/organizational-memory` | Same detail route |
| Human reuse | **Knowledge Explorer overview** → `/#knowledge-explorer` | Same overview | **Use the knowledge** → `/use-the-knowledge#knowledge-explorer` |
| Agent reuse | **AI Agent overview** → `/#ai-agent` | Same overview | **AI Agent** → `/use-the-knowledge#ai-agent` |
| Quality & Control | **Controls overview** → `/#controlled-ai-work` | Same overview | **Quality & Control** → `/quality-control` |
| Shared Operations | **Shared Operations overview** → `/#shared-operations` | Same overview | **Shared Operations** → `/shared-operations` |
| Contact | **Contact** → `/#contact`, copy only | **Contact** → `/#contact`, working enquiry | Same enquiry |

`/#knowledge-discovery` and `/#organizational-memory` are also proposed implementation anchors on the corresponding existing Home headings. All six added overview anchors must be created and checked in WP-WEB-04, including focus/scroll offset behavior. Product groups retain their intended categories; the two reuse overview links occupy Retain and reuse. These labels describe explanatory website sections, not a live product interface.

Availability-aware navigation applies during **every packet**, not just the Home-only milestone. Keep the intended final destination in the route registry, but render a link only when that destination and anchor exist in the current build and are eligible for that build mode. During intermediate detail packets, keep the Home-only overview navigation for pages not yet available and activate each eligible detail link independently. Home capability CTAs remain omitted until their actual detail target exists. Never generate a placeholder destination or choose an unrecorded replacement to satisfy a packet's action list.

Private review builds may link between implemented preview-eligible pages. Production builds may link only to publication-eligible pages. Record temporarily omitted handoffs as deferred integration checks; their absence does not block an intermediate implementation packet. WP-WEB-11 must activate and verify all intended handoffs among the four completed pages, including Meaning → Discovery and Discovery → Memory, before release acceptance. The three out-of-scope detail destinations remain pending.

Every completed detail page includes Product overview, contextual interlinks, two or three related destinations, four crawlable FAQs and Discuss your use case → `/#contact`.

### Shared publication policy

WP-WEB-04 owns the initial publication manifest and build enforcement for Home and all product-page routes. In a later increment, WP-WEB-09 will extend the same policy to articles; it is not a dependency of this release and will not introduce a separate approval mechanism.

Each page record identifies its route, implementation state, private-preview eligibility, publication request/state, reviewed public-content digest, referenced claim/evidence revisions, public-display clearance revisions, reviewer and review date. The reviewed content includes visible copy, captions, alternatives, metadata and structured data. Internal records are build-time inputs and must not be serialized into public output.

Production eligibility requires an implemented page, a publication request, current editorial/claims approval and valid clearances. Missing state defaults to unpublished. A changed reviewed-content digest, changed referenced claim/evidence revision, or changed/revoked clearance invalidates the approval until re-reviewed. Relevant source revisions are refreshed under WP-WEB-01 and before release; this policy does not claim live monitoring of external Pages.

Use this eligible set for route generation, navigation, related links, search indexes, feeds if added, and sitemap. A production publication request with invalid approval fails the build. Unrequested drafts are excluded. A final output audit must fail if any excluded page, its metadata or private editorial data appears in the deployable output, including through an ordinary Astro file-based route.

Provide a separate private-review build mode/output for implemented preview-eligible pages. It must not be deployable through the production release path or emit public discovery artifacts. Local/private reviews can use production compilation and optimization for performance checks without conferring publication approval. Use access control for hosted review material; `noindex` is not a clearance mechanism.

## 6. Work-packet sequence and status

Statuses reflect evidenced work as of 9 December 2026: WP-WEB-01's source and claims baseline is recorded, with evidence/clearance gates still open; WP-WEB-02's design review is delivered and Direction A Editorial is selected; WP-WEB-03 is **Partially complete — remaining unframed choices remain proposals**; WP-WEB-04 is **Implemented for private review**; WP-WEB-05 Home design was accepted for the Meaning detail-page design pass; WP-WEB-06 is **Implemented for private review**, with visual and editorial acceptance pending. WP-WEB-09 is **Deferred — later increment**; its ID is retained for traceability. See [`wp-web-06-meaning-review.md`](wp-web-06-meaning-review.md) for the Meaning implementation evidence, [`wp-web-05-final-home-review.md`](wp-web-05-final-home-review.md) for Home evidence and [`wp-web-04-home-review.md`](wp-web-04-home-review.md) for earlier history.

| Packet | Goal | Depends on | Status |
| --- | --- | --- | --- |
| WP-WEB-01 | Source, claims, route and asset baseline | None | In progress |
| WP-WEB-02 | Two revised visual directions and design review | 01 design inputs | Delivered; Direction A Editorial selected and refined in Figma |
| WP-WEB-03 | Selected design system and full Home specification | 02 review delivered; user selects direction and revisions | Partially complete; remaining specification is carried into 04 as reviewable proposals |
| WP-WEB-04 | Static foundation and responsive Home | 02 delivered and direction selected; record remaining 03 decisions alongside implementation | Implemented for private review; WP-WEB-05 acceptance pending |
| WP-WEB-05 | Home review and acceptance gate | 04 | Home design accepted for WP-WEB-06 |
| WP-WEB-06 | Meaning detail page | 05; reconciled recorded example or reviewed illustrative fallback | Implemented for private review; visual/editorial acceptance pending |
| WP-WEB-07 | Knowledge Discovery detail page | 06 implementation acceptance; same reconciled example or reviewed fallback | Not started |
| WP-WEB-08 | Organizational Memory detail page | 07 | Not started |
| WP-WEB-09 | Future article infrastructure (specification retained) | Separate later-increment authorization; accepted shared site foundation | Deferred — later increment |
| WP-WEB-10 | Contact delivery and release configuration | 05; delivery/domain decisions | Not started |
| WP-WEB-11 | Integrated quality and claims acceptance | 06, 07, 08, 10; excludes deferred 09 | Not started |
| WP-WEB-12 | Release readiness and deployment handoff | 11 | Not started |

### WP-WEB-01 — Source, claims, route and asset baseline

**Goal:** establish traceable implementation inputs and surface conflicts before they enter public content.

Tasks:

- Record relevant Page revisions, exact page openings, narrative beats, actions and FAQ wording.
- Map public copy, captions, metadata and example statements to claims, evidence maturity and required qualifications.
- Check section 5's existing stage-by-stage action/navigation matrix against the current Sitemap & Navigation and Home storyboard. Record source revision, any mismatch and its resolution in the route/action matrix; do not duplicate the full matrix here. The comparison found that published storyboard/sitemap destinations are `/`, `/#meaning`, `/meaning`, `/knowledge-discovery`, `/organizational-memory`, `/use-the-knowledge#knowledge-explorer`, `/use-the-knowledge#ai-agent`, `/quality-control`, `/shared-operations` and `/#contact`; Home CTA labels and the Contact handoff match. Interim omission of not-yet-built Home CTAs and staged Memory overview actions are implementation proposals. Added Home section anchors are proposals, not source-approved routes. The map is internally consistent; review its proposed anchors and staged labels before WP-WEB-03 locks navigation. This review does not block WP-WEB-02 visual exploration. Record source revisions, mismatches and resolution in the route/action matrix.
- Compare candidate examples against the supplied [Actual Meaning and Knowledge Discovery Examples](https://chatgpt.com/space/page_e48b3a8269d481918bf64c4d1bb3d857) export (snapshot 5 Dec 2026, 11:15:52 Singapore time; logical store `inspiralv0_dev`) and linked original source material. The export lists both cluster/run pairs, so they are distinct retained records with overlapping subject matter, not one record whose IDs can be combined. The storyboard pair `41495C50-08A8-4335-8B0D-65DAE5C9FDB7` / `3220734B-298F-4EC2-B6E1-B40FE886E9F8`, with relationship `078E4409-2C0A-458E-BAA1-DE2E61A800B1`, matches the export entry “Organizational Memory’s role in addressing dispersed or fading meaning associated with retained records.” Product Intent's C11 pair `34A9F506-671D-4211-B70B-B63409D07302` / `6128B8CA-3679-4646-BBD6-8676B8D2135E` is a separate entry titled “Organizational Memory addressing the dispersal and fading of usable meaning behind retained records.” Do not merge their statements, findings, runs or support into one asserted record. Compare the actual Meaning Problem, relationship interpretation, cluster description, relationship direction, purpose, exact supporting passage text/handles, recorded outcome/fidelity/qualification and human-review status. The supplied Page reports the historical example as Explain, sufficient, supported fidelity, Accepted qualification, human review Not recorded; it says supporting passage text matches original Markdown after whitespace normalization. It does not provide global passage identifiers: labels such as E0/E1/E2/E4 are local to the export. Record unavailable fields explicitly; this export is historical, not a fresh database readback.
- Record public-display permission separately from provenance reconciliation and private-preview eligibility. For each source excerpt, retained output and asset, record the granting person/authority, exact text/file and version or digest covered, permitted public contexts, restrictions/attribution requirements, decision date and evidence of the grant. Record private-preview eligibility independently. Pending public clearance does not block eligible private implementation.
- If recorded provenance cannot be reconciled, prepare an explicitly illustrative replacement for product-owner review. Do not carry conflicting records into an asserted recorded example. The fallback must preserve the storyboard's message and limits, remove demonstrated-execution implications, and keep the same identity across all three detail pages.
- Inventory candidate assets and record every storyboard-versus-asset change in section 9. Finalize the production copy list and derivative priorities after WP-WEB-02/03 selects the visual direction and Home composition.
- Keep private evidence in non-public editorial records.

Deliverables: source/claim matrix; source-checked route/action matrix awaiting user acceptance of its proposed interim behavior; example provenance comparison with exact matched/differing/unavailable fields and evidence references; itemized public-clearance register tied to material versions; separate private-preview eligibility record; candidate asset inventory and storyboard delta list (final production copy list deferred to WP-WEB-02/03); unresolved-decision log.

Acceptance:

- No undocumented source substitution or merged example record.
- The two fading-context clusters are recorded as distinct entries from the same supplied export. The storyboard-selected `41495...` record is matched to its export entry; the C11 `34A9...` record remains a separate overlapping example. Supporting passage text is described at the export's available granularity; global passage IDs are unavailable in the supplied Page and are not invented.
- Provenance is resolved only when authoritative records and exact supporting passages substantiate which identifiers and statements belong together. Otherwise the record explicitly remains unresolved and no recorded-example detail is presented as verified.
- Every public source excerpt, retained output and asset has a clearance decision tied to the exact material/version, granting authority, scope and restrictions. A missing or ambiguous grant is uncleared. Private-preview eligibility is separately recorded.
- Every planned public claim has a source, maturity label and qualification decision.
- Unresolved public clearance blocks publication, not visual exploration using marked internal review content.
- Detail implementation may proceed with a reconciled, preview-eligible recorded example while public clearance is pending, or with a product-owner-reviewed illustrative fallback. A fallback is an explicit editorial change, not a silent substitution; its wording and assets still need public clearance before release.
- The existing stage-by-stage route/action matrix is checked against current sitemap/storyboard revisions, discrepancies are resolved or recorded, and the matrix receives explicit user acceptance—including proposed Home anchors, omissions and staged labels—before WP-WEB-03 locks the Home specification and navigation behavior. Full sitemap and this increment's available routes remain distinguished. This review does not block WP-WEB-02 visual exploration.

#### WP-WEB-01 working baseline — 8 December 2026

This is the packet's evidence record, not a publication approval. Source Pages were refreshed on 8 December 2026. Sitemap & Navigation was updated 8 Dec 2026 06:29 UTC; Home storyboard 8 Dec 2026 07:14 UTC; Product Intent and the Claims Register were last updated 5 Dec 2026. Meaning, Discovery and Memory storyboards were updated 8 Dec 2026. Refresh these sources before design review if they change.

**Claims baseline**

| Public subject | Register mapping | Evidence class / wording boundary |
| --- | --- | --- |
| Product summary | PUB-001 | Bounded current behavior; current retained execution example is Organizational Memory / Explain, not every purpose or domain. |
| Sources and Meaning | PUB-002–006 | Source remains a basis; interpretations use defined business categories and separate fidelity/definition-fit checks. Does not prove source truth, universal coverage or capture of every condition. Use “can retain” for scope/conditions. |
| Knowledge Discovery | PUB-007–012 | Bounded purpose-led research; PUB-008/009/012 demonstrated for reviewed retained Explain examples. No exhaustive research, universal accuracy, multi-hop evidence from the 11-record sample, capability implementation or effectiveness claim. |
| Consumers and reuse | PUB-013, PUB-015, PUB-016 | People can inspect; agent/application reuse depends on suitable integration and consumer fit-checks. No completed consuming-agent task or quantified time/cost/quality result. PUB-016 is future potential only. |
| Controlled work and assurance | PUB-018, PUB-020 | Bounded mechanisms support inspection and are designed to reduce drift/unsupported conclusions; no guarantee, certification or measured reduction. Human decision/approval remains distinct. |
| Security and purposes | PUB-019, PUB-021, PUB-011 | Mechanisms apply only to reviewed routes; cloud/deployment assumptions stay explicit. Diagnose/Decide/Assure are configured, not equivalent demonstrated runs; Assure is distinct from assurance supported by controls. |
| Extension and future domains | PUB-014, PUB-017 | ContentStudio is an outside-core real business use case with bounded implemented stages; full integration/publication readiness and Organizational Memory storage remain planned. Other domains are potential applications only. |

Rejected framing to exclude: “understands your business,” “eliminates hallucinations/drift,” “finds the answer,” platform positioning, automatic article publication, certification, guaranteed security, inherited controls for external agents, quantified savings, and unqualified claims that the retained cluster proves implementation/effectiveness. Each final page statement, caption, alternative, metadata field and structured-data value still needs exact claim mapping and qualification review.

**Example provenance comparison**

The supplied Actual Meaning and Knowledge Discovery Examples Page contains one historical export with both pairs. The Knowledge Discovery storyboard's cluster `41495C50-08A8-4335-8B0D-65DAE5C9FDB7`, run `3220734B-298F-4EC2-B6E1-B40FE886E9F8`, relationship `078E4409-2C0A-458E-BAA1-DE2E61A800B1` matches the export entry describing Organizational Memory's role in addressing dispersed/fading meaning. Product Intent's C11 cluster `34A9F506-671D-4211-B70B-B63409D07302`, run `6128B8CA-3679-4646-BBD6-8676B8D2135E`, is a distinct overlapping entry in that export. Do not combine identifiers or statements. The export records Explain, sufficient result, supported fidelity, Accepted qualification and no recorded human review; its retrieval time is 5 Dec 2026 11:15:52 Singapore time from `inspiralv0_dev`. It is not a live database read. Global passage IDs and the complete exact passage-to-output comparison are unavailable from the Page content; export-local E-labels are not global IDs. Record these fields unavailable pending an authorized current source/export and exact passage handles. Thus the identity conflict is explained by two distinct records, but full passage-level provenance and current state remain unverified.

**Clearance and preview status**

No grant/clearance evidence was supplied for the exact source excerpts, retained outputs, or asset files. Their public-display status is therefore **uncleared**. Do not interpret access to the Pages or repository as permission to publish. Permission authority, covered text/file version or digest, allowed context, attribution/restrictions and decision date remain unrecorded. Local/access-controlled private-preview eligibility for the retained source/output also remains unconfirmed. Candidate storyboard artwork can be used for internal design review subject to the same internal-use check; production copying waits for WP-WEB-02/03, and public clearance remains required.

**Candidate asset inventory**

Read-only inspection found 20 files (13 PNG, seven SVG), 16,750,522 bytes total. These are candidates/reference assets only; no asset was copied into `inspiral-web`.

| Candidate | Observed role and storyboard delta |
| --- | --- |
| `ui/mobile-hero-organizational-memory-frozen-390.png` | Current 390 × 739 Home hero reference, including Apps, Agents, the three knowledge layers and the Organizational Memory bracket. Use this original image as the illustration source; keep website copy and navigation as live text. The Paper review crops the illustration region to avoid duplicating screenshot-embedded copy and CTA. |
| `meaning-cycle.svg`; `ui/mobile-meaning-reuse.png` | Home Meaning cycle/reference. SVG cycles Formula/Supplier/Cyber in 12 seconds with Formula reduced-motion state; implementation needs in-view playback and pause. Not the recorded detail example. |
| `knowledge-discovery-cycle.svg`; `ui/mobile-knowledge-discovery-v2.png` | Canonical Formula geometry and investigation-frame reference. SVG loops in nine seconds, omits persistent Formula Specification caption and colors qualified edge teal; current storyboard requires caption, graphite established edges, completion by about 5.7 seconds and held state. PNG is not a completed fallback. |
| `ui/mobile-organizational-memory-v2.svg` | Current three-group artwork/canonical Formula graph; Supplier nodes are a straight row, while storyboard requires a staggered six-node/five-edge chain and Formula → Cyber → Supplier → Formula emphasis. |
| `organizational-memory-concept.svg`; `organizational-memory-concept-v2.svg` | Earlier generic/overlapping concepts; exclude from current Home composition. |
| `ui/people-knowledge-explorer.svg` | Desktop concept loops seven seconds and reveals details immediately; storyboard requires one selection, reserved panel, details revealed by click and held readable state by about three seconds. Recompose for 390 px. |
| `ui/ai-agent-conversation.svg`; `ui/mobile-ai-agent-v2.png` | Earlier reply/caption and 16-second SVG timing (answer around 6.9 seconds); PNG has cyan boundary. Current storyboard requires illustrative cue, current reply, lavender boundary, canonical graph and answer/graph/source by seconds 3–4. |
| `ui/mobile-controlled-ai-work-final.png` | Illustration reference; add “Across this work” in live copy and preserve “Human review when required.” |
| `ui/mobile-shared-operations-final.png` | Illustration reference; preserve equal weight for workflow, AI usage/cost and visibility. |
| `ui/hero-four-layers-reference.png`; `ui/mobile-hero-four-layers-v1.png`; `ui/mobile-hero-apps-agents.png`; `ui/mobile-meaning-v1.png`; `ui/mobile-knowledge-discovery-v1.png`; `ui/mobile-organizational-memory-v1.png` | Older/reference compositions to compare during visual review, not approved production artwork. |

All SVGs inspected in the source asset directory are self-contained for image/script purposes; add unique IDs if embedded more than once. Final copy list, derivatives, font treatment and optimization remain WP-WEB-02/03 decisions.

**Route/action acceptance state**

The source route targets and Home CTA wording match the plan's full-route map. Stage-specific omission of unavailable detail CTAs, proposed Home overview anchors, proposed overview labels, and the four-page Organizational Memory reuse handoffs are additional website decisions. They are recorded in section 5 for review, not source-approved. WP-WEB-01's route comparison is complete. For the Home-only build, implement the section 5 stage map as written, keep unavailable detail destinations inactive, and present the proposed interim labels/anchors for review at WP-WEB-05; do not treat them as sitemap-approved routes.

**Packet status:** source and claims baseline recorded; historical example pairs distinguished; candidate assets and deltas recorded; route comparison complete. **Not accepted/complete:** exact passage-level provenance/current database state, private-preview eligibility, source/output/asset clearance evidence, and user acceptance of the proposed interim route behavior. These items retain their stated gates but do not block design review. Resolve each at the publication or implementation gate that uses it; the packet is not marked Accepted.

### WP-WEB-02 — Visual alternatives and first design review

**Goal:** choose the website's visual character independently of the viewport mock styling.

Tasks:

- Present two distinct directions for a fair comparison: A Editorial and B Mineral. The earlier Fieldnotes option was too close to Editorial and added page copy that was not in the storyboard, so it is retained only on the superseded first-pass board.
- Apply both directions to the same Home hero and Meaning content section at 390 px and 1440 px: 2 directions × 2 sections × 2 viewport sizes.
- Keep public copy, represented objects, sequence, and navigation labels/destinations consistent between directions. Put direction names in the review-board names outside the page designs.
- Use the original `ui/mobile-hero-organizational-memory-frozen-390.png` hero illustration and original Meaning artwork (`ui/mobile-meaning-reuse.png` on mobile; `meaning-cycle.svg` on desktop). Keep explanatory copy and navigation as live text. Crop only to remove screenshot-embedded copy; do not omit Apps, Agents, Knowledge Discovery, Meanings, Sources or the Organizational Memory bracket.
- Add the same readable live-text sequence beneath both hero illustrations to reinforce the raster labels: “Sources → Meanings → Knowledge Discovery → Apps and Agents” and “Organizational Memory spans the layers.” Treat this as review copy for confirmation against the approved Home text before implementation.
- Include the shared Product and How it works navigation, common CTA treatment, source/object legibility, and one 390 px open-menu state.
- Show proposed font pairing, interface colour roles, spacing, component treatment and motion rationale for each direction. Keep semantic illustration colours distinct from proposed interface colours. Include a static/reduced-motion treatment note; these comparison boards remain static.

Deliverables: [Figma design file](https://www.figma.com/design/WzrowW1AG7OyBaQKLdHhr0?node-id=1-3) with a locked Paper reference page containing the exported source frames, editable Direction A/B mobile and desktop frames, and the shared mobile-menu frame. The original Paper file was not changed. The first-pass board remains superseded history. The user's Direction A selection and refinements are recorded as the input to WP-WEB-03/04.

Acceptance:

- The two alternatives differ in typography, composition and character, not only accent colour.
- Both preserve the same public copy, message, sequence, illustration objects and navigation destinations, with readable source/object labels.
- The original hero visibly communicates Apps and Agents above Knowledge Discovery, Meanings and Sources, with Organizational Memory spanning the layers; the Meaning image clearly connects one selected passage to four distinct meanings.
- The hero's small raster labels are reinforced by the same live-text sequence in both directions; its wording remains a proposal until copy review.
- Both directions are shown at 390 px and 1440 px, mobile content is cropped to its actual content, and a shared mobile open-menu state is available for review.
- New visual decisions remain proposals until reviewed. Direction A is now selected as the working Home design; this selection does not approve visual decisions for scenes not represented in the Figma frames.

**Milestone M1:** delivered in the Figma design file. On 8 December 2026, the user selected Direction A Editorial as the working Home design. Its mobile and desktop frames were refined and reviewed; the Paper reference captures remain locked and Direction B remains unchanged. The full eight-scene specification is not complete, so remaining WP-WEB-03 work is carried into WP-WEB-04 as proposals for review with the rendered Home.

### WP-WEB-03 — Selected system and full Home specification

**Goal:** make the chosen direction concrete enough to implement consistently. The user has selected Direction A Editorial. The remaining full-Home specification is being completed alongside the first implementation by explicit direction, so WP-WEB-03 is no longer a start gate for WP-WEB-04.

Tasks:

- Define typography, colour roles, spacing, widths, breakpoints, focus styles, buttons, links and navigation states.
- Specify all eight Home scenes, contact and footer at 390 px and desktop.
- Preserve content-driven heights and natural feed order; no mandatory full-screen panels.
- Specify reusable source/meaning/finding/qualification components needed by later pages without building those pages.
- Define canonical Formula geometry and distinguish relationship strokes, lineage and research cues.
- Specify entry, completion, interruption, return, pause, no-script and reduced-motion behavior for each animation.
- Review the exact section 5 action map and overview-anchor additions. Show form styling only in design boards; the implemented Home review contact section is copy-only until WP-WEB-10.

Deliverables: Direction A specification for designed frames; component inventory; motion state table; reviewed asset transformation list. Remaining scene-level visual choices are recorded as proposals alongside the rendered Home and reviewed at WP-WEB-05; they do not silently become approved tokens.

Acceptance: Direction A is applied coherently to its designed frames; remaining Home scenes follow the storyboard and are clearly recorded as review proposals; core explanations are readable before motion; no unresolved visual choice is silently treated as approved. WP-WEB-03's remaining acceptance is reviewed with WP-WEB-05.

### WP-WEB-04 — Static foundation and rendered responsive Home

**Goal:** deliver the first working website milestone: a private-review Home with shared navigation. This packet also records WP-WEB-03's remaining scene-level specification as review proposals. It does not authorize detail-page implementation, public publication or deployment.

Tasks:

- Initialize the Astro/TypeScript application and tooling; choose and lock supported dependency versions.
- Build semantic layout, shared navigation, footer, metadata and approved design tokens.
- Implement the shared page-publication manifest, production gate, separate private-review mode and generated-output audit specified in section 5 before adding public routes.
- Make all navigation and section actions resolve through the current build's eligible route/anchor set; preserve intended later destinations for integration checks.
- Copy only selected assets and create local optimized derivatives; do not modify the original repository.
- Implement all eight Home scenes in storyboard order, with text in HTML and reserved illustration dimensions.
- Implement menu interaction and minimal viewport lifecycle logic; keep scene effects CSS-first.
- Keep illustrative app controls outside the page tab order; outer site controls remain functional.
- Add `#contact` with the heading “Discuss your use case” and explanatory copy asking what the visitor wants to achieve and how to reply. In the review build, add “Enquiry form preview only — not accepting submissions.” Render no form element, input fields, submit control, submission handler or delivery request. Form styling may be shown separately in the design boards. WP-WEB-10 alone introduces the working form after delivery is configured and tested.
- Implement and verify all overview anchors and exact action labels in section 5's Home-only map; omitted CTAs must not leave inactive controls behind.
- Do not generate pending or not-yet-built detail routes.
- Run the available build and Lighthouse checks for the private-review Home. Capture the complete page at 390 px and 1440 px, and record timing, keyboard, reduced-motion, image-loading and full-scroll review results. WP-WEB-05 remains the formal Home acceptance gate.
- Keep the private-review output separate from the production release path. Do not publish or deploy this milestone.

Deliverables: optimized private-review build and gated production build path; rendered Home at 390 px and 1440 px; page-publication manifest/policy; local asset manifest; Home screenshots, available Lighthouse results and implementation/validation notes.

Acceptance:

- Hero → Meaning → Discovery → Memory → Explorer → Agent → Controls → Operations → Contact sequence is complete.
- Fast scroll, direct-anchor entry, leaving mid-beat and returning preserve the specified state.
- Formula geometry and source identity persist across scenes; no false live-agent claim.
- Essential content remains available with JavaScript disabled and reduced motion enabled.
- Site builds without access to the original repository.
- Negative-case checks confirm that an unapproved product page cannot enter production HTML, metadata, navigation, search or sitemap, including via a file-based route. Changed claims/clearances invalidate approval; private-review output cannot be released as production.
- Home can be reviewed before publication approval without weakening the production gate.
- The contact anchor reaches readable section copy; clicking, pressing Enter or navigating with a keyboard cannot submit data or show a false success message. No personal-data input is offered before WP-WEB-10. Public launch still requires that packet's working enquiry.

**Milestone M2:** first implementation milestone. Do not build detail pages until WP-WEB-05 is accepted.

### WP-WEB-05 — Direction A visual corrections and Home acceptance

**Goal:** review the corrected private-review Home and record design acceptance before extending the site. Direction A remains the visual reference for navigation, hero, and Meaning typography and colour. Later user-directed Hero layout, SVG, motion, and lower-section copy changes are the current review target; record their differences from the frozen frames explicitly. The storyboard governs the remaining copy, order, and motion except for those recorded changes. Sections without Figma frames remain visual proposals for review.

**Execution order:**

1. **Lock the comparison baseline.** Compare the current committed private-review Home with the frozen Direction A frames at 390 × 844 and 1440 × 844. Treat the frame coordinates below as historical comparison evidence, not current placement targets where later user direction changed the layout. Record the later decisions and any remaining proposals separately. Preserve prior captures as before evidence.
2. **Apply only the frame-specific type and colour values.** Verify Newsreader and DM Sans font files and their serving/licence requirements. For the designed frames, use paper `#fffefa`, ink `#141c1f`, body `#596366`, teal `#1f6b5e`, and divider `#d1d6d4`. Use Newsreader SemiBold for the hero heading (36 px mobile, 62 px desktop) and Meaning heading (27 px mobile, 44 px desktop); use DM Sans for supporting copy and controls. Do not propagate these values as approved tokens to unframed sections; those remain proposals.
3. **Review navigation and current Hero geometry.** Preserve the Direction A type hierarchy and working navigation. On mobile, keep the copy above the SVG, the principle line above the CTA, and the full-height Hero below the 60 px header. On desktop, keep copy and SVG side by side, the CTA beneath the headline, and the principle line centered across the Hero 24–32 px above its divider. The desktop Hero fills the available first screen below navigation. At 1024 × 768 and 1440 × 900, Meaning begins after that first screen. Check intermediate widths, line wrapping, keyboard behaviour, and section links. Earlier Figma coordinates remain in the comparison evidence rather than acting as current acceptance coordinates.
4. **Review the revised Hero illustration and motion.** The website uses the three-sheet SVG rather than the earlier cropped PNG. Verify its labels, larger sheets, fixed Apps and Agents sizing on mobile, and clear bracket connections. The Meaning and Knowledge Discovery sheet outlines settle upward once over about 900 ms with a short stagger; their bracket arms follow. All objects are visible on first paint, dots and labels remain still, and reduced motion shows the completed frame. Check the full composition at 390 × 844, 440 × 956, 1024 × 768, and desktop widths without cropping or horizontal overflow.
5. **Correct the Meaning composition.** Match the mobile heading wrap and approved Formula Specification crop to its frame slot. On desktop, match the 44 px heading and two-line wrap beside the source → passage → four meanings diagram. Formula Specification remains the only active source; preserve four separate meanings and add no relationships between meaning nodes. Resolve the caption before acceptance: retain crawlable explanation in HTML, but remove or de-emphasize any visible duplicate that disrupts the designed sequence.
6. **Fix desktop alignment for tall sections.** At 1440 px, top-align the Organizational Memory and AI Agent section copy with their artwork so the heading and explanation appear with the first meaningful part of each illustration, instead of midway down a tall graphic. Preserve the full artwork and storyboard order; do not compress a section to fit the 844 px viewport. Review the headings and eyebrow wraps for Explorer, Memory, and Agent as proposals; avoid a stranded final word on a label and bring any preferred lower-page scale to review rather than treating it as approved.
7. **Fit Explorer artwork to its current source ratio.** The reviewed desktop SVG now has a `0 220 1440 635` viewBox (about 2.27:1); the earlier 1440 × 900 viewBox is historical. Match the desktop slot to the current SVG ratio and render the complete visible workspace at its natural proportions. Do not use `cover` or cap the image height in a way that restores horizontal letterboxing. The panel may continue below the fold, but no artwork or content should be clipped by its own container.
8. **Review the remaining Home sections.** Check storyboard sequence, qualifications, asset proportions, and the later user-directed scope cue “Across all Inspiral work” in Controlled AI Work. Confirm that it introduces controls across developing meanings and findings and their reuse. Keep unframed typography, cards, spacing, and illustration treatments marked as proposals; do not create detail-page routes.
9. **Verify and record.** Capture fresh complete-page renders at 390 × 844 and 1440 × 844, plus Hero checks at 440 × 956, 1024 × 768, and 1440 × 900. Scroll each desktop section from its heading through its full artwork and inspect final animation states. Check line breaks, copy-to-art alignment, horizontal overflow, image crops, section handoffs, interim links, keyboard operation, reduced motion, image loading, and the AI Agent → Controlled AI Work transition. Run the private-review build and current Lighthouse/accessibility checks. Record before/after evidence, current code revision, resolved issues, remaining proposals, automated results, and human visual acceptance as separate facts.

**Deliverables:** corrected private-review Home; before/after screenshots at both reference sizes; desktop section screenshots showing heading-to-art alignment and complete Explorer artwork; updated review record with resolved and remaining proposal decisions; fresh build and Lighthouse evidence; explicit user acceptance. Local Playwright captures and Lighthouse reports may remain under ignored `artifacts/`, but the final review record must include the measurements, results, and a durable copy or review link for selected acceptance screenshots so the committed record can be audited later.

**Acceptance:** the hero and Meaning preserve the specified type, colours, hierarchy, and story while the recorded user-directed Hero changes govern its current geometry and motion. The first screen contains the complete Hero and CTA at the checked mobile and desktop sizes; the desktop principle line is centered near the divider and the mobile line stays above the CTA. At 1440 px, Memory and Agent copy begins alongside the first meaningful part of its artwork, and the complete Explorer SVG is visible at a legible size with no crop or excessive letterboxing. Lower Home scenes follow the storyboard and the recorded copy changes; all visible actions resolve; no blocking claims, readability, accessibility, or motion issue remains. This is design/product acceptance only: claims approval, public-display clearances, and publication eligibility remain separate gates. Explicit user acceptance permits detail-page implementation.

### WP-WEB-06 — Meaning detail page

**Goal:** explain a reusable business meaning with its source, assessment and limitations.

Tasks:

- Use H1 “Use a business meaning with its source in view.”
- Implement the four beats: standalone meaning; check against source; later reuse; direct use or further research.
- Make Inspect an example target `#meaning-example`.
- The Figma design pass uses the user-provided recorded Outcome example from Organizational Memory. Preserve the passage wording “Execution changes. Understanding preserves confidence.” and the selected Outcome “Understanding preserves confidence as execution changes.” as distinct statements, followed by that Outcome's Lineage. The earlier storyboard Problem example remains historical storyboard text, not a second example on this page. Public-display clearance remains a separate gate.
- Distinguish recorded assessment from human approval. Do not add graph relationships or a cluster boundary.
- Keep the later handover a possible reuse scenario.
- Add the four storyboard FAQs, related links, Product overview and enquiry action.

Deliverables: responsive `/meaning` in private review; claim mapping; reconciled recorded example or reviewed illustrative fallback; separate clearance/publication status; page checks and review evidence.

Implementation acceptance: direct entry is understandable without Home; source and meaning are readable together; direct reuse does not require Discovery; four FAQs are crawlable; qualifiers persist in metadata and alternatives; applicable section 11 checks pass in private review. Pending public clearance does not prevent implementation acceptance. Publication remains separately gated by section 5, and unavailable onward links follow section 5's interim rule.

### WP-WEB-07 — Knowledge Discovery detail page

**Goal:** explain what separate meanings support together for a purpose.

Tasks:

- Use H1 “See what separate meanings support together.” and Inspect the finding → `#recorded-finding`.
- Implement the four beats: finding; supporting relationship; scope and limits; retained basis.
- Continue the same reconciled Problem identity or reviewed illustrative fallback from Meaning; pending public clearance is recorded separately.
- Show exactly the recorded Organizational Memory → addresses → Problem relationship.
- Keep Purpose: Explain and “It does not guarantee correct interpretation” with the finding.
- Do not invent rejected candidates, multi-hop paths, achieved customer outcomes or equivalent demonstrations of other purposes.
- Add Explore Organizational Memory, contextual links, four storyboard FAQs and enquiry action.

Deliverables: responsive `/knowledge-discovery` in private review; reconciled example mapping or explicitly reviewed fallback; separate clearance/publication status; validation/review evidence.

Implementation acceptance: finding is more prominent than the connection graphic; lineage and relationship are distinct; complete answer is visible without animation; evidence remains bounded and applicable section 11 checks pass. The exact recorded relationship and example requirements apply to the recorded version; any illustrative replacement follows the explicit WP-WEB-01 editorial decision and is never labelled recorded. Pending public clearance does not prevent implementation acceptance. Defer Explore Organizational Memory until its destination is available, then verify activation in WP-WEB-11.

### WP-WEB-08 — Organizational Memory detail page

**Goal:** show what a later task can return to and how the consumer judges fit.

Tasks:

- Use H1 “Return to what the work established.” and See what is retained → `#retained-work`.
- Implement: choose retained starting point; inspect basis/status; check fit; continue to use.
- Show Problem and Explain finding as separate, equally valid choices; do not connect the choices with a researched edge.
- Label “Recorded results · Possible later use.”
- Restore full short labels, Explain purpose and material limit immediately below the compact opening previews.
- Distinguish Inspiral's retention capability from the Organizational Memory capability described by the source.
- Explain staleness, missing context, no automatic requalification and suitable-integration boundaries.
- Add four storyboard FAQs, related links and enquiry action. Until the reuse detail page is eligible, use **Knowledge Explorer overview** → `/#knowledge-explorer` as the primary reuse action and **AI Agent overview** → `/#ai-agent` as the secondary action, exactly as section 5 specifies.

Deliverables: responsive `/organizational-memory` in private review; provenance/claim mapping or the same reviewed illustrative fallback used by the preceding pages; separate clearance/publication status; validation/review evidence.

Implementation acceptance: both choices and their basis remain accessible without scripts; retention is not an approval badge; no completed downstream task is implied; applicable section 11 checks pass. Recorded labels apply only to reconciled recorded material; an approved fallback uses illustrative labels consistently across all three pages. Pending public clearance does not prevent implementation acceptance or override section 5's publication gate.

### WP-WEB-09 — Article collection and publication gate (deferred)

**Status:** Deferred to a separately authorized later increment. This packet is not required for WP-WEB-11 or the four-page release. No article collection, layout, routes or article-specific tests are implemented now.

**Goal:** implement future editorial publishing from the contract below when that later increment begins. Retaining this specification does not authorize article authoring or publication.

Tasks:

- Define schema-validated Markdown collection and shared article layout; permit MDX only for justified embedded components.
- Require immutable ID, explicit unique slug, title, description, author, language and valid publication/update dates.
- Validate slugs as unique lowercase words separated by hyphens, with no embedded path separators; title or filename edits must not regenerate them. Validate required publication dates, chronological update dates, author references, local media/alt text and approval metadata. Publication dates are required only for entries requesting publication.
- Define draft state, editorial approval, claims review, reviewer/date, reviewed-content digest, evidence/example classification and media clearance.
- Default to draft and pending approval. Support an explicitly reviewed “no product claims” case.
- Generate `/articles/<slug>/` only from the explicit slug, never from title or filename.
- Compare published ID-to-slug mappings against a publication manifest; reject accidental changes. Intentional migrations require reviewed redirects.
- Extend WP-WEB-04's shared publication policy and manifest to articles. Reuse its approval invalidation and production/private-review separation for routes, index, related content, navigation, search, feeds if added, and sitemap.
- Keep the index unexposed until an approved article exists. Do not add a search interface merely to test filtering.
- Render author/date, readable prose, source notes, captions, optional contents and contextual links through the shared layout.

Deliverables: collection schema; shared layout; route/index generation; publication policy; slug manifest mechanism; focused negative-case tests.

Acceptance tests:

- Title and filename changes do not change an explicit URL.
- Duplicate/invalid slugs and unreviewed published-slug changes fail.
- Draft, future-dated, unapproved and uncleared entries produce no public route or discovery entry.
- Changes to reviewed content, referenced claim/evidence revisions or clearance status invalidate approval; a requested publication missing current approvals fails the build.
- Internal evidence fields do not leak into generated HTML, JSON, bundles or indexes.
- In the later increment, tests use isolated fixtures outside the publishable collection. Article authoring/publication requires its own scope decision; test fixtures are never public articles.

### WP-WEB-10 — Contact delivery and release configuration

**Goal:** make enquiry and deployment behavior concrete and testable.

Tasks:

- Confirm recipient, submission service, canonical domain and host configuration.
- Implement accessible enquiry fields asking what the visitor wants to achieve and how to reply.
- Replace WP-WEB-04's copy-only preview only after the recipient/service is configured and delivery tests pass. Add a real form, submission handling and truthful success/error states; remove the review-only notice. Until then, keep the copy-only boundary intact.
- Verify delivery, validation, error/success states and suitable abuse protection without exposing credentials.
- Establish privacy requirements for submitted data and publish legal destinations only when their content is ready.
- Configure canonical/slash redirects, cache behavior, robots policy and sitemap generation.
- Keep private previews access-controlled where they contain uncleared material; `noindex` is not access control.

Deliverables: tested enquiry integration; deployment configuration; delivery evidence; canonical/indexing decisions.

Acceptance: real delivery is verified; no false success state; unavailable legal/detail/article routes are absent; production-domain metadata is accurate. External messages used to test delivery require appropriate authorization.

### WP-WEB-11 — Integrated performance, accessibility, search and claims validation

**Goal:** establish release evidence for the four-page increment.

Tasks:

- Run section 11 checks across all four completed pages and supported states.
- Check every route, anchor, menu entry, contextual link and CTA against availability.
- Close the deferred handoff list: activate Meaning → Discovery, Discovery → Memory, the Home CTAs for Meaning, Knowledge Discovery and Organizational Memory, and required contextual/related links among available pages. Keep Explorer, Controls and Operations CTAs omitted until their detail destinations are eligible, as specified in section 5. Verify targets and anchors in the release candidate; do not accept temporary omissions among the four completed pages as final navigation.
- Run shared publication-gate negative cases for the four product pages, including revoked clearance, changed claim revision and accidental file-based route generation. Article schema/layout/filtering tests remain deferred with WP-WEB-09; verify only that no article routes, navigation entries or discovery artifacts are published in this increment.
- Check every Home CTA, navigation entry and Organizational Memory reuse action against section 5's four-page-release map. Verify explicit overview labels, working anchors, required omissions and a tested contact form replacing the copy-only preview.
- Inspect built output for private evidence, drafts, uncleared examples and unavailable routes.
- Verify all detail pages have 3–5 FAQs (the selected storyboards specify four each).
- Review each opening and FAQ independently for extractable meaning with necessary conditions.
- Compare public copy, metadata, structured data, captions and alternatives against current approved claims.
- Reconfirm build independence from the source asset repository.

Deliverables: per-page acceptance matrix; fixed-version Lighthouse reports; accessibility/search/claims review; resolved findings and remaining limitations.

Acceptance: no blocking findings; all publication gates pass; user-facing claims match cleared evidence; documented manual review complements automated checks.

### WP-WEB-12 — Release readiness and deployment handoff

**Goal:** provide a concrete release candidate and a clear operational handoff.

Tasks:

- Summarize completed packets, human approvals, evidence clearance and remaining deferred scope.
- Document build/deploy procedure, rollback, contact ownership and publication workflow.
- Prepare a production-ready release candidate; deployment follows explicit release authorization.
- After authorized deployment, verify canonical routes, contact delivery, assets, sitemap and production accessibility/performance.
- Record field-performance follow-up separately from lab acceptance; do not claim field targets passed before data exists.

Deliverables: release checklist, approved candidate, rollback instructions, deployment verification when authorized.

Acceptance: only approved pages are public; pending detail pages and articles remain absent; operational ownership and limitations are explicit.

## 7. Page narrative and action contract

| Page | Sequence | Primary actions |
| --- | --- | --- |
| Home | Hero → Meaning → Discovery → Memory → Explorer → Agent → Controlled AI Work → Shared Operations → Contact | See how it works → `/#meaning`; completed capability CTAs → their detail pages; enquiry → `/#contact`. |
| Meaning | Source-supported meaning → assessment → possible later reuse → independent use or research | Inspect an example → `#meaning-example`; Explore Knowledge Discovery. |
| Knowledge Discovery | Finding → one supporting relationship → purpose/limits → retained basis | Inspect the finding → `#recorded-finding`; Explore Organizational Memory. |
| Organizational Memory | Later task → two retained choices → basis/status → fit → reuse | See what is retained → `#retained-work`; human inspection primary, suitable agent use secondary. |

Home Agent has no CTA; scrolling hands off to “Across all Inspiral work” in Controlled AI Work. The enquiry is not the Home hero action. Do not describe the eight scenes as eight mandatory processing stages.

## 8. Design and motion proposals

No website design system is approved. Review these directions in WP-WEB-02:

| Direction | Proposed character |
| --- | --- |
| Editorial clarity | Serif headings, humanist sans body, warm paper/charcoal and restrained dark-teal actions. |
| Precise workspace | Clear sans typography, white/slate, deep-blue interface actions and precise diagram alignment. |
| Human fieldnotes | Softer humanist typography, pale neutral surfaces, ink and restrained aubergine actions, with subtle annotations. |

Starting proposals: 17–18 px body text; 1.55–1.7 line height; 60–68 character prose measure; approximately 20 px mobile gutters; 4/8-based spacing scale; comfortable 44 × 44 px interaction targets. Review fonts, colour contrast, density, illustration finish and button treatment visually rather than treating these numbers as an approved system.

Semantic illustration identity remains consistent: Ingredient green; Formula/Sample/Test teal; Cyber blue; Supplier amber; candidate research purple; retained Formula boundary lavender. Labels, shapes and strokes also communicate meaning.

| Scene | Playback contract |
| --- | --- |
| Hero | All objects present at first paint; Meaning and Knowledge Discovery sheets and bracket settle once over about 900 ms; static reduced-motion state. |
| Meaning | 12-second Formula → Supplier → Cyber loop only while visible; restart Formula on entry; accessible pause; static Formula fallback. |
| Discovery | Investigate Sample–Test; qualify around 4.9–5.7 seconds; hold completed cluster. |
| Memory | Show all groups; Formula emphasis first, then Cyber and Supplier, then Formula held. |
| Explorer | One selection; allocate panel space; readable Test/source details by about three seconds; hold. |
| Agent | Question, brief thinking, then reply/cluster/source by seconds 3–4; hold. |
| Controls and Operations | Static; all essential cues simultaneous. |

Start enhanced playback when the illustration centre enters the viewport, including anchor entry. Discovery/Memory/Explorer/Agent play once per page visit; leaving mid-beat settles the final state and returning keeps it. Reduced motion/no-script shows complete explanatory states. Essential copy is never delayed by animation.

## 9. Asset baseline and required changes

Read-only source directory:

`/Users/anandakrishnamarri/Documents/MacProjects/inspiralv7/inpiralv7/storyboard_assets`

Initial inventory: 20 files, comprising 13 PNGs and seven SVGs, approximately 16.75 MB. Full-viewport PNGs are composition references, not production page screenshots. Their embedded headings, menus and buttons must become HTML.

| Source asset | Treatment / known difference |
| --- | --- |
| `ui/mobile-hero-organizational-memory-frozen-390.png` | Current hero reference with Memory bracket; produce illustration-only local artwork and preserve approved alt text. |
| `meaning-cycle.svg`, `ui/mobile-meaning-reuse.png` | Home Meaning references; add lifecycle/pause handling. Do not pass Formula art off as the recorded detail example. |
| `knowledge-discovery-cycle.svg` | Canonical geometry; replace nine-second infinite looping with held completion; add Formula Specification caption; established Sample–Test edge becomes graphite. |
| `ui/mobile-knowledge-discovery-v2.png` | Investigation frame only; not the completed fallback. |
| `ui/mobile-organizational-memory-v2.svg` | Supplier nodes currently form a straight row; storyboard requires a staggered six-node/five-segment chain. Add specified emphasis sequence. |
| `organizational-memory-concept.svg`, `organizational-memory-concept-v2.svg` | Historical generic/overlapping cluster concepts; exclude from production composition. |
| `ui/people-knowledge-explorer.svg` | Seven-second loop and immediately visible details differ from one-click reveal/hold; recompose for mobile legibility. |
| `ui/ai-agent-conversation.svg` | Earlier caption/reply and 16-second loop; answer appears around 6.9 seconds. Use current suitable-integration caption and reply, complete by seconds 3–4. |
| `ui/mobile-ai-agent-v2.png` | Older reply and bright cyan boundary; current boundary is lavender and geometry must be canonical. |
| `ui/mobile-controlled-ai-work-final.png` | Preserve illustration labels; use the current “Across all Inspiral work” scope cue in HTML; keep “when required” legible. |
| `ui/mobile-shared-operations-final.png` | Preserve equal weight of workflow, AI usage/cost and visibility; isolate artwork. |
| Remaining older hero/v1 PNGs | Historical alternatives; do not copy into production by default. |

Canonical Formula centres in the Discovery SVG's 720 × 620 coordinate system: Ingredient (132,174), Formula (302,305), Sample (497,414), Test (596,146). Reuse circle radii, curved paths and expanded boundary with uniform scaling. Established edges are graphite; emphasize selection through the Test ring. Source lineage remains distinct.

Current Agent reply: “The test is linked to the formula through its sample.” Keep Formula Specification visible and label the conversation Illustrative example.

Asset manifest fields: original reference/revision, selected use, derivative path, changes, dimensions, source/permission status and alt text. SVGs inspected in the initial audit had no external image/script dependency; prefix IDs when embedding reused drawings to avoid collisions. No symlinks or absolute-path imports into the other repository.

## 10. Open decisions and publication blockers

| Item | Required resolution | Blocking boundary |
| --- | --- | --- |
| Website visual direction | User chooses reviewed direction and changes. | Application implementation. |
| Rendered Home acceptance | Review at 390 px and desktop. | Detail-page implementation. |
| Recorded example identity | Reconcile exact outputs, supporting passages and identifiers below before presenting them as one recorded example, or obtain product-owner review of an explicit illustrative fallback. | Use of the recorded example in detail implementation; unrelated design work can continue. |
| Private-preview eligibility | Confirm reconciled material is suitable for local/access-controlled review, or use the reviewed illustrative fallback. | Inclusion of affected material in private previews; distinct from public clearance. |
| Public-display clearance | Approve source wording, retained output and media, including any illustrative replacement. Pending clearance permits eligible private implementation but not production publication. | Publication of affected material only. |
| Interim pending-route treatment | Review explicit Home-overview links and omitted outward CTAs. | Navigation acceptance. |
| Contact and hosting | Confirm recipient, service, domain and legal/data requirements. | Public launch. |

**Provenance conflict:** Product Intent's fading-context example identifies C11, cluster `34A9F506-671D-4211-B70B-B63409D07302`, run `6128B8CA-3679-4646-BBD6-8676B8D2135E`. The Knowledge Discovery storyboard identifies cluster `41495C50-08A8-4335-8B0D-65DAE5C9FDB7`, run `3220734B-298F-4EC2-B6E1-B40FE886E9F8`, relationship `078E4409-2C0A-458E-BAA1-DE2E61A800B1`. Do not assume these are the same record or combine them silently.

Evidence boundaries to preserve:

- Reviewed retained evidence demonstrates Explain in a bounded historical example, not every configured purpose or domain.
- The selected recorded path has one relationship, not demonstrated multi-hop research.
- Human approval is not recorded in the sample.
- Source grounding and assessment do not prove real-world truth or universal correctness.
- The source describes a capability; its finding does not establish that capability's implementation or effectiveness.
- Retention does not automatically update or requalify findings after source changes.
- Suitable integration does not establish completed consumer-agent work or inherited external execution controls.
- Savings and quality improvements must not become quantified claims without separate evidence.

## 11. Acceptance criteria

### Performance

- Lighthouse Performance, Accessibility, Best Practices and SEO: at least 95 each, mobile and desktop.
- Record median of three cold-load production audits per page with the same Lighthouse version/settings, including deployed preview.
- Lab targets: LCP ≤2.5 seconds; CLS ≤0.1.
- After launch, assess field LCP ≤2.5 seconds, INP ≤200 ms and CLS ≤0.1 at the 75th percentile when sufficient data exists.
- Proposed initial budgets, to validate in Home: first-party JS ≤30 KB compressed; CSS ≤40 KB compressed; initial transfer ≤500 KB; no framework runtime by default.
- Reserve illustration dimensions; optimize and self-host required fonts; do not lazy-load the LCP asset; defer lower-page raster media and stop offscreen animation.

### Accessibility and responsive behavior

- Target WCAG 2.2 AA; automated tools do not replace manual checks.
- Check 390 px and desktop, narrower reflow, browser zoom, keyboard and screen-reader reading order.
- Verify skip link, menu state/focus/closure, visible focus, anchor offsets, accessible forms and descriptive links.
- Ensure readable source labels, qualifications and no colour-only meaning.
- Provide motion pause, reduced-motion and no-script states without losing explanation.
- Hero illustration alt text: “Organizational Memory retains source passages, business meanings and researched findings for reuse in apps and by AI agents.”

### Search, GEO and AEO

- Main explanations and full FAQ answers exist in initial HTML; use native disclosures only if their contents remain accessible.
- Unique titles/descriptions, coherent headings, canonical URLs and crawlable contextual links.
- Keep claim subject, answer and material qualifications close together for independent extraction.
- Use structured data only where appropriate to visible approved content; future articles use accurate article metadata.
- Publication-aware sitemap, search and related links; exclude drafts, unapproved content and pending routes from generated output.
- Do not promise search ranking, AI citations or rich results. No special AI file or markup is assumed necessary.

### Claims and publication

- Validate visible text, captions, alternatives, metadata and structured data against claim mappings.
- Distinguish editorial summaries from verbatim retained output.
- Keep actual source text and output within cleared use; do not expose internal Pages or local evidence paths publicly.
- The shared production gate covers the four product pages now: implementation/publication state, current editorial/claims approvals and clearances. Approval is bound to the reviewed public content and referenced claim/evidence/clearance revisions. Article draft/date/schema checks remain specified in deferred WP-WEB-09 and are not a four-page release dependency.
- Run negative cases for unapproved product routes, changed/revoked dependencies, metadata leakage and accidental publication of private-review output. Production release acceptance requires all four in-scope pages to be eligible and their intended interlinks active.
- Human review checks whether prose actually preserves conditions; schema validation alone cannot establish this.

## 12. Packet execution and completion records

For each packet, record:

- status: Not started / In progress / Ready for review / Accepted / Blocked;
- source revisions and dependency acceptance;
- files/artifacts changed and scope deviations;
- automated checks and actual results;
- manual/visual evidence at 390 px and desktop where applicable;
- unresolved findings, owner and next action;
- human review decision and date when a review gate applies.
- implementation acceptance, private-preview eligibility and public publication approval as separate facts; an Accepted implementation packet is not permission to publish its content.

Do not mark a packet Accepted solely because code builds or automated tests pass. Do not broaden scope to pending pages or articles to close a packet. Deployment and public publication remain distinct from implementation completion.

## 13. Technical references

- [Astro islands architecture](https://docs.astro.build/en/concepts/islands/)
- [Astro content collections](https://docs.astro.build/en/guides/content-collections/)
- [Google guidance on generative search features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

Recheck version-specific APIs and host behavior when implementing; the architecture above is the planning contract, not a dependency-version lock.
