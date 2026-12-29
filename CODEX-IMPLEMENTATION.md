# Codex implementation guide — Shared Operations

Implement the existing `/shared-operations/` page in `inspiral-web` from the [reviewed eight-viewport storyboard](https://chatgpt.com/space/page_e7a677e323388191851701105e461888) (revision 4). Use its embedded visual preview for composition and the copy below for the eight sections. Complete implementation and verification locally. Leave the storyboard, product, other pages and deployment untouched.

## Scope and preparation

1. Read `AGENTS.md` and its relevant Astro component and styling guides. Inspect `git status --short` and preserve all unrelated changes. No commit, push or deployment is part of this task.
2. Edit `src/components/SharedOperationsPage.astro` and its scoped CSS. The existing `src/pages/[slug].astro` route already renders it. Keep SiteLayout, page metadata, navigation state, shared header and footer, main landmark, and MobileFaq. Avoid global stylesheet or shared component changes.
3. Before replacing the six sections, inventory their evidence, assets, links, IDs and FAQs. Keep a local baseline for comparison. Inspect `src/components/QualityControlPage.astro`, `src/pages/human-ai-accountability.astro` and `src/pages/governance.astro` as read-only references.
4. Build one continuous page with eight sections followed by the existing FAQs. Omit the preview's screen picker, section numbers, simulated header, fixed heights and review navigation. Use native HTML and accessible SVG where needed. Keep text selectable.

Governance explains ShiftBy’s standards. Quality & Control explains result eligibility. Human–AI Accountability explains authority and decisions. Shared Operations demonstrates the checks, waits, resource use and retained execution records that an operator can inspect. Keep Inspiral positioned as ShiftBy’s non-commercial reference implementation.

## Mobile composition

Design first at 390 × 844. Check 360 × 740, 375 × 667 and 440 × 956. Use the shared header, 18 px mobile gutters, short serif headings, alternating warm white and pale green sections, and a single dominant visual. Allow natural scrolling on small screens. At 1440 × 900 place copy left and evidence right.

Each viewport opens with an eyebrow, headline and one supporting sentence. Keep the decisive fact visible without tapping. Use one optional disclosure for detail. Pair every colour with a text status. Preserve readable numbers and avoid horizontal scrolling in the main story. Three-second signals below are design targets. VP08 places its supporting line beneath the record. Use one H1, then H2 headings. Match the actual content gutters of Quality & Control and Human–AI Accountability after accounting for parent padding. Use shared typography, visible keyboard focus, generous touch targets and text labels for each status. Respect the shared document scroll padding when positioning anchors.

## Section specifications

Use the section title after the VP number as the eyebrow. Render the bold headline and supporting copy. The three-second signal, visual directions, evidence notes and transitions are editorial instructions. Keep them out of the public copy. Treat links to the old Shared Operations page as source references. Retain their evidence locally in the relevant section instead of linking a disclosure back to itself.

### VP01 · Shared Operations · `#overview`

**Different workflows share the same controls.**

Follow progress, AI spending and work that needs attention across Inspiral.

**Three-second signal** — Three workflows share operational controls.

**Mobile visual** — Show three equal branches labelled Source Readiness, Meaning and Knowledge Discovery meeting one band labelled Shared Operations. Below it place three icons with Progress, Spending and Attention. No sequence arrows between workflows.

**Evidence and disclosure** — Illustration based on the [existing overview](https://inspiral.dev/shared-operations/#overview) and its workflow details. Move the recorded Meaning totals to VP08. Limit scope to work managed by Inspiral.

**Transition** — Use “See how a task starts ↓” to lead into eligibility.

### VP02 · Workflow execution · `#execution`

**How does a run move forward?**

Inspiral checks each task’s requirements and saves progress as work advances.

**Three-second signal** — Work advances through controlled, recorded steps.

**Mobile visual** — Trace one registered task vertically through Check requirements → Execute task → Save progress → Next eligible task. Mark the checkpoint clearly. Show the path for eligible work only.

**Evidence and disclosure** — Documented behaviour illustrated from [native application rules](https://inspiral.dev/architecture/#native-experience), [workflow coordination](https://inspiral.dev/architecture/#workflow) and [spending controls](https://inspiral.dev/shared-operations/#spending). In “How execution works”, explain that Swift checks registered tasks and Temporal coordinates progress. Inspiral keeps the local run record. Avoid depicting a real rejection or a universal provider gateway.

**Transition** — Use the saved checkpoint to introduce the scope of a completed request.

### VP03 · Run progress · `#progress`

**What finished? What remains?**

Knowledge Discovery confirmed the requested cluster and retained 162 discovery scopes for future work.

**Three-second signal** — A completed request can leave other discovery work for later.

**Mobile visual** — Label the record “Organizational Memory · Knowledge Discovery”. Pair “Current request · 1 cluster confirmed” with “Future discovery · 162 scopes retained”. Show “0 of 162 scopes processed” alongside the retained count. Keep the two measures separate.

**Evidence and disclosure** — Reuse the [recorded cluster request](https://inspiral.dev/shared-operations/#progress). Under “Inspect checkpoints” retain admission of 792/792 objects, qualification of 1/1 paths, clustering of 1/1 paths and confirmation of 1/1 clusters. Keep the separate Source Readiness example of eight ready passages distinct from VP05.

**Transition** — Progress is one operational record. Spending has its own scope.

### VP04 · AI FinOps · `#spending`

**Control spending as work runs.**

Inspiral reserves allowance before an AI call and reconciles recorded usage afterward.

**Three-second signal** — Spending controls apply before and after each call.

**Mobile visual** — Connect Check → Reserve → Reconcile across the width of the visual. Below, label the global budget snapshot. Show US$35.88 remaining, a bar with 28.24% used, US$14.12 used of US$50.00 and no open exposure. Keep calculated usage totals in the disclosure.

**Evidence and disclosure** — [Recorded budget and usage](https://inspiral.dev/shared-operations/#spending). “Inspect usage and limits” separates the 30/31 reporting runs, 490 calls, 2,513,610 tokens and US$9.07 recorded cost from the global budget. Keep the module breakdown and partial usage note. Retain the separate two-call Knowledge Discovery example. Explain concurrent reservations, unresolved exposure, retries, task limits and provider invoice differences.

**Transition** — Shift from allowance to a different reason for waiting.

### VP05 · Operational attention · `#decisions`

**Which work is waiting?**

A flagged passage can hold up the work that depends on it while other assessments continue.

**Three-second signal** — One hold can affect only part of a workflow.

**Mobile visual** — Start with “Source Readiness · Bounded AI”. Highlight “Passage 8 · Waiting for review”. Branch to “Affected work · Waiting” and “Other assessments · Can continue”. Use a pause icon and label the second branch as a possibility. Omit mock approval controls.

**Evidence and disclosure** — Use the [Passage 8 record](https://inspiral.dev/shared-operations/#decisions). In “Inspect the hold” retain the supporting-reference reason and before-submission evidence. A draft message does not establish approval. Keep the 144-item Inbox capture explicitly separate. Link to [Human–AI Accountability](https://inspiral.dev/human-ai-accountability/#vp-03) for reviewer authority.

**Transition** — A wait and a stopped run require different handling.

### VP06 · Recovery and cancellation · `#recovery`

**What survives a stop?**

After cancellation, the run still shows how far it got.

**Three-second signal** — Saved progress is visible even when work stops.

**Mobile visual** — Reproduce the recorded “Cancelled” status above a partial progress bar labelled “150 of 722 statement vectors”. Show “Organizational Memory · Knowledge Discovery” and “55m 28s elapsed”. Leave the remainder empty. No resume animation or success tick.

**Evidence and disclosure** — [Cancelled run record](https://inspiral.dev/shared-operations/#recovery). Under “Retry, recover or cancel”, distinguish a stop request from settled cancellation. A retry must satisfy current rules and spending checks. Resolve uncertain outcomes before repeating affected work. Link to the [separate Meaning recovery example](https://inspiral.dev/architecture/#workflow) for how retained results can prevent repeated work. This cancelled run establishes no successful restart.

**Transition** — Move to a separate completed run and examine its elapsed time.

### VP07 · Observability and performance · `#evidence`

**Spot unusually long runs.**

Compare a run’s elapsed time with other completed runs to identify where investigation may be needed.

**Three-second signal** — This run stands out and warrants investigation.

**Mobile visual** — Lead with “Meaning · CD94A1AB · Completed”. Compare three labelled durations on a common scale. Run 41m 46s, 95th percentile 6m 18s, median 53s. Keep durations outside the bars. Show “Elapsed time includes waits” beside the comparison.

**Evidence and disclosure** — Reuse [recorded elapsed times](https://inspiral.dev/shared-operations/#evidence). Retain the full chart in “Inspect timings” with its original run labels, a full-size link and unmeasured deterministic time. Task durations can overlap. These figures do not identify a cause or measure provider latency alone.

**Transition** — Move from the timing comparison to a separate Meaning summary. Keep CD94A1AB on the timing chart only.

### VP08 · Run record · `#run-record`

**Inspect the work behind the result.**

**Closing line**
See what ran, what it consumed and what still needs attention.

**Three-second signal** — I can see what ran, what it consumed and what needs review.

**Mobile visual** — Show the Bounded AI · Meaning summary. Pair Completed with 591 of 591 objects processed. Align 131 AI calls, 732,725 tokens and US$2.95 calculated cost in three rows. Show “74 findings sent to Inbox” below the metrics. Place the closing line beneath the record, before the disclosure. Keep the VP07 identifier confined to timing evidence unless a source confirms the match.

**Evidence and disclosure** — Use the [Meaning run summary](https://inspiral.dev/shared-operations/#overview). “Inspect this run” shows 40 extraction calls and 91 semantic validation calls. The record does not establish review closure, qualification or readiness for reuse. Keep the [timing record](https://inspiral.dev/shared-operations/#evidence) separate.

**Transition** — Close with “What makes a result eligible?” linking to [Quality & Control](https://inspiral.dev/quality-control/). Keep FAQs below the eight sections.

## Evidence and navigation checks

- Link the VP01 primary action to `#execution`. Provide a secondary text route to `#run-record` for visitors following the recorded Meaning example from Governance.
- Keep all existing heading IDs, including `#spending-title`, and preserve `#run-statuses`, `#decisions`, `#progress`, `#recovery`, `#evidence`, `#overview` and `#spending`. Ensure targeted content is visible on direct navigation, including any target moved into a disclosure.
- Retain the existing workflow SVG, Inbox finding, cancelled status and elapsed-time chart as supporting evidence. Check the asset routes in `src/pages/shared-operations-assets/[file].webp.ts`. Only the expanded detailed chart may use a horizontally scrollable, labelled region. Preserve the full-size chart link.
- Keep the spending snapshot distinct from calculated cost. Preserve the module breakdown, incomplete reporting, provider invoice qualification and reservation rules. Preserve both the passage hold and separate Inbox example. Show recorded states as evidence, without simulated interactive approval buttons.
- Keep CD94A1AB exclusively in VP07. The 74 findings were sent for review. Their current resolution status is unknown. Preserve the four existing FAQ questions, answers and links after VP08.
- For visual review, check that a visitor can distinguish a retained scope from a processed scope, budget balance from calculated cost, a waiting passage from a cancelled run, and a completed run from resolved findings. Never combine independent records into a single execution history.

## Acceptance and handoff

1. Run `npm run build`. Check `./node_modules/.bin/astro dev status` and reuse the running server. If needed, start it with `./node_modules/.bin/astro dev --background`. Report the actual local URL.
2. Use Playwright on the implemented route at 320×568, 360×740, 375×667, 390×844, 440×956, 768×1024, 820×1180 and 1440×900. Wait for fonts and visible images. Capture all eight sections at phone and desktop sizes. Save screenshots and geometry JSON outside the repo.
3. Measure page and section widths, parent and content gutters, sticky header clearance, heading positions, visual boundaries and takeaway bottoms after scrolling each section into view. Compare with the two reference pages. Aim to show each primary takeaway at the reviewed phone sizes. Allow natural scrolling on small screens and with enlarged text. Never hide content to meet a height target.
4. Inspect the captures for wrapping, overlap, clipped connectors, readable labels and hierarchy. Test keyboard and pointer access, open and close disclosures and FAQs, verify loaded images, full-size chart, cross-page links and inbound fragment targets. Check that expanded content remains reachable and the page has no horizontal overflow.
5. Resolve issues within scope and recheck affected sizes. Review the final diff and status against the baseline. Report changed files, local review URL, build result, geometry and screenshot links, and any unresolved limitations. Distinguish visual judgments from user testing.
