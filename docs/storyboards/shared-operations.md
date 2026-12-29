# Shared Operations — implemented storyboard

Approved website baseline: `ca5092822bb6c7d08c59677986eaa5028d749e4b`. [Live page](https://inspiral.dev/shared-operations/).

This records the implemented page, including disclosure copy and supporting sections. It is not a new design or a claim that every detail is visible on first paint. Existing evidence and availability qualifications remain part of the story.

## 01 · Keep track of AI work.

[View this section](https://inspiral.dev/shared-operations/#overview)

**Copy, evidence and disclosures**

- See what’s running, what it costs and what needs attention across Inspiral.

**Actions and evidence links**

- [See how a task starts ↓](https://inspiral.dev/shared-operations/#execution)
- [Inspect a recorded Meaning run](https://inspiral.dev/shared-operations/#run-record)

## 02 · How does work move forward?

[View this section](https://inspiral.dev/shared-operations/#execution)

**Copy, evidence and disclosures**

- Inspiral checks each task, saves progress and identifies what can run next.
- Registered task
- Check requirements
- Execute task
- Save progress
- Next eligible task
- Inspect execution controls
- Shared Swift rules check registered tasks. Temporal coordinates the workflow while Inspiral keeps a local run record. Task and spending checks apply before eligible AI work is dispatched. This illustration does not represent a particular recorded task.

**Actions and evidence links**

- [Inspect workflow coordination](https://inspiral.dev/architecture#workflow)

## 03 · What finished? What remains?

[View this section](https://inspiral.dev/shared-operations/#progress)

**Copy, evidence and disclosures**

- The requested cluster was confirmed. Further discovery can continue later.
- Inspect checkpoints
- The request admitted 792 of 792 objects. One path passed qualification and clustering, and one cluster was confirmed. This request explored 0 of 162 additional areas. All 162 discovery scopes were retained for future work.
- A separate Source Readiness run had eight ready passages. The Bounded AI Meaning run confirmed 591 objects with 40 extraction calls and 91 semantic validation calls.

**Visual meaning**

- Recorded cluster request phases and counts

**Existing media**

- [svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MDAgNjAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+CiAgPHRpdGxlIGlkPSJ0aXRsZSI+S25vd2xlZGdlIERpc2NvdmVyeSB3b3JrZmxvdzwvdGl0bGU+CiAgPGRlc2MgaWQ9ImRlc2MiPkEgdmVjdG9yIHJlbmRlcmluZyBvZiB0aGUgcmVjb3JkZWQgY2x1c3RlciByZXF1ZXN0OiBhZG1pc3Npb24gY29tcGxldGVkIGZvciA3OTIgb2JqZWN0cywgMTYyIGRpc2NvdmVyeSBzY29wZXMgcmV0YWluZWQsIG9uZSBwYXRoIHF1YWxpZmllZCBhbmQgY2x1c3RlcmVkLCBhbmQgb25lIGNsdXN0ZXIgY29uZmlybWVkLjwvZGVzYz4KICA8ZGVmcz4KICAgIDxnIGlkPSJkb25lIj4KICAgICAgPHBhdGggZD0ibTAtNyA3IDctNyA3IiBmaWxsPSJub25lIiBzdHJva2U9IiM4YjkyOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICAgIDxjaXJjbGUgY3g9IjM2IiByPSIxMyIgZmlsbD0iIzJlYzQ1YyIvPgogICAgICA8cGF0aCBkPSJtMzAgMCA0IDQgOC05IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyLjciLz4KICAgIDwvZz4KICAgIDxwYXRoIGlkPSJzcGFya2xlIiBkPSJNMC0xMiAzLTMgMTIgMCAzIDMgMCAxMi0zIDMtMTIgMC0zLTNaIiBmaWxsPSIjYzYyYmUxIi8+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSI4OTgiIGhlaWdodD0iNTk4IiByeD0iMjAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI2Q3ZGRkYSIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHBhdGggZD0iTTEgMTIwaDg5OE0xIDIxMGg4OThNMSAzMzBoODk4TTEgNDIwaDg5OE0xIDUxMGg4OTgiIHN0cm9rZT0iI2RjZTFkZSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICA8ZyBmaWxsPSIjMjAyNjI1IiBmb250LWZhbWlseT0iQXJpYWwsIEhlbHZldGljYSwgc2Fucy1zZXJpZiI+CiAgICA8dGV4dCB4PSIzMiIgeT0iNTIiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiPldvcmtmbG93PC90ZXh0PgogICAgPHRleHQgeD0iMTY1IiB5PSI1MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIyMCI+Q2x1c3RlciByZXF1ZXN0IGNvbXBsZXRlZDwvdGV4dD4KICAgIDx0ZXh0IHg9IjMyIiB5PSI5MSIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+R3JvdXBlZCBLbm93bGVkZ2UgRGlzY292ZXJ5IHBoYXNlczwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI2RvbmUiIHg9IjM2IiB5PSIxNjQiLz4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iMTY0IiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNzAwIj5BZG1pc3Npb248L3RleHQ+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjE5MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+NzkyLzc5MiBvYmplY3RzPC90ZXh0PgogICAgPHVzZSBocmVmPSIjZG9uZSIgeD0iMzYiIHk9IjI1NSIvPgogICAgPHRleHQgeD0iMTA0IiB5PSIyNTUiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI3MDAiPlJlbGF0aW9uc2hpcCBkaXNjb3ZlcnkgYW5kIHRyYXZlcnNhbDwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI3NwYXJrbGUiIHg9IjUxMCIgeT0iMjQ4Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjI4NCIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+MTYyIHNjb3BlcyBrZXB0IGZvciBmdXR1cmUgZGlzY292ZXJ5PC90ZXh0PgogICAgPHRleHQgeD0iMTA0IiB5PSIzMTAiIGZpbGw9IiM2NjcwNmMiIGZvbnQtc2l6ZT0iMTgiPjAgb2YgMTYyIHByb2Nlc3NlZCBpbiB0aGlzIHJlcXVlc3Q8L3RleHQ+CiAgICA8dXNlIGhyZWY9IiNkb25lIiB4PSIzNiIgeT0iMzc0Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjM3NCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjcwMCI+UGF0aCBxdWFsaWZpY2F0aW9uPC90ZXh0PgogICAgPHVzZSBocmVmPSIjc3BhcmtsZSIgeD0iMzEwIiB5PSIzNjciLz4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iNDAyIiBmaWxsPSIjNjY3MDZjIiBmb250LXNpemU9IjE4Ij4xLzEgcGF0aHM8L3RleHQ+CiAgICA8dXNlIGhyZWY9IiNkb25lIiB4PSIzNiIgeT0iNDY0Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjQ2NCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjcwMCI+Q2x1c3RlcmluZzwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI3NwYXJrbGUiIHg9IjIyNSIgeT0iNDU3Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjQ5MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+MS8xIHBhdGhzPC90ZXh0PgogICAgPHVzZSBocmVmPSIjZG9uZSIgeD0iMzYiIHk9IjU1NCIvPgogICAgPHRleHQgeD0iMTA0IiB5PSI1NTQiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI3MDAiPkNvbmZpcm1hdGlvbjwvdGV4dD4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iNTgyIiBmaWxsPSIjNjY3MDZjIiBmb250LXNpemU9IjE4Ij4xLzEgY2x1c3RlcnM8L3RleHQ+CiAgPC9nPgo8L3N2Zz4K](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MDAgNjAwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idGl0bGUgZGVzYyI+CiAgPHRpdGxlIGlkPSJ0aXRsZSI+S25vd2xlZGdlIERpc2NvdmVyeSB3b3JrZmxvdzwvdGl0bGU+CiAgPGRlc2MgaWQ9ImRlc2MiPkEgdmVjdG9yIHJlbmRlcmluZyBvZiB0aGUgcmVjb3JkZWQgY2x1c3RlciByZXF1ZXN0OiBhZG1pc3Npb24gY29tcGxldGVkIGZvciA3OTIgb2JqZWN0cywgMTYyIGRpc2NvdmVyeSBzY29wZXMgcmV0YWluZWQsIG9uZSBwYXRoIHF1YWxpZmllZCBhbmQgY2x1c3RlcmVkLCBhbmQgb25lIGNsdXN0ZXIgY29uZmlybWVkLjwvZGVzYz4KICA8ZGVmcz4KICAgIDxnIGlkPSJkb25lIj4KICAgICAgPHBhdGggZD0ibTAtNyA3IDctNyA3IiBmaWxsPSJub25lIiBzdHJva2U9IiM4YjkyOTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgICAgIDxjaXJjbGUgY3g9IjM2IiByPSIxMyIgZmlsbD0iIzJlYzQ1YyIvPgogICAgICA8cGF0aCBkPSJtMzAgMCA0IDQgOC05IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLXdpZHRoPSIyLjciLz4KICAgIDwvZz4KICAgIDxwYXRoIGlkPSJzcGFya2xlIiBkPSJNMC0xMiAzLTMgMTIgMCAzIDMgMCAxMi0zIDMtMTIgMC0zLTNaIiBmaWxsPSIjYzYyYmUxIi8+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjEiIHk9IjEiIHdpZHRoPSI4OTgiIGhlaWdodD0iNTk4IiByeD0iMjAiIGZpbGw9IiNmZmYiIHN0cm9rZT0iI2Q3ZGRkYSIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHBhdGggZD0iTTEgMTIwaDg5OE0xIDIxMGg4OThNMSAzMzBoODk4TTEgNDIwaDg5OE0xIDUxMGg4OTgiIHN0cm9rZT0iI2RjZTFkZSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KICA8ZyBmaWxsPSIjMjAyNjI1IiBmb250LWZhbWlseT0iQXJpYWwsIEhlbHZldGljYSwgc2Fucy1zZXJpZiI+CiAgICA8dGV4dCB4PSIzMiIgeT0iNTIiIGZvbnQtc2l6ZT0iMjUiIGZvbnQtd2VpZ2h0PSI3MDAiPldvcmtmbG93PC90ZXh0PgogICAgPHRleHQgeD0iMTY1IiB5PSI1MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIyMCI+Q2x1c3RlciByZXF1ZXN0IGNvbXBsZXRlZDwvdGV4dD4KICAgIDx0ZXh0IHg9IjMyIiB5PSI5MSIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+R3JvdXBlZCBLbm93bGVkZ2UgRGlzY292ZXJ5IHBoYXNlczwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI2RvbmUiIHg9IjM2IiB5PSIxNjQiLz4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iMTY0IiBmb250LXNpemU9IjIyIiBmb250LXdlaWdodD0iNzAwIj5BZG1pc3Npb248L3RleHQ+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjE5MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+NzkyLzc5MiBvYmplY3RzPC90ZXh0PgogICAgPHVzZSBocmVmPSIjZG9uZSIgeD0iMzYiIHk9IjI1NSIvPgogICAgPHRleHQgeD0iMTA0IiB5PSIyNTUiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI3MDAiPlJlbGF0aW9uc2hpcCBkaXNjb3ZlcnkgYW5kIHRyYXZlcnNhbDwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI3NwYXJrbGUiIHg9IjUxMCIgeT0iMjQ4Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjI4NCIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+MTYyIHNjb3BlcyBrZXB0IGZvciBmdXR1cmUgZGlzY292ZXJ5PC90ZXh0PgogICAgPHRleHQgeD0iMTA0IiB5PSIzMTAiIGZpbGw9IiM2NjcwNmMiIGZvbnQtc2l6ZT0iMTgiPjAgb2YgMTYyIHByb2Nlc3NlZCBpbiB0aGlzIHJlcXVlc3Q8L3RleHQ+CiAgICA8dXNlIGhyZWY9IiNkb25lIiB4PSIzNiIgeT0iMzc0Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjM3NCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjcwMCI+UGF0aCBxdWFsaWZpY2F0aW9uPC90ZXh0PgogICAgPHVzZSBocmVmPSIjc3BhcmtsZSIgeD0iMzEwIiB5PSIzNjciLz4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iNDAyIiBmaWxsPSIjNjY3MDZjIiBmb250LXNpemU9IjE4Ij4xLzEgcGF0aHM8L3RleHQ+CiAgICA8dXNlIGhyZWY9IiNkb25lIiB4PSIzNiIgeT0iNDY0Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjQ2NCIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjcwMCI+Q2x1c3RlcmluZzwvdGV4dD4KICAgIDx1c2UgaHJlZj0iI3NwYXJrbGUiIHg9IjIyNSIgeT0iNDU3Ii8+CiAgICA8dGV4dCB4PSIxMDQiIHk9IjQ5MiIgZmlsbD0iIzY2NzA2YyIgZm9udC1zaXplPSIxOCI+MS8xIHBhdGhzPC90ZXh0PgogICAgPHVzZSBocmVmPSIjZG9uZSIgeD0iMzYiIHk9IjU1NCIvPgogICAgPHRleHQgeD0iMTA0IiB5PSI1NTQiIGZvbnQtc2l6ZT0iMjIiIGZvbnQtd2VpZ2h0PSI3MDAiPkNvbmZpcm1hdGlvbjwvdGV4dD4KICAgIDx0ZXh0IHg9IjEwNCIgeT0iNTgyIiBmaWxsPSIjNjY3MDZjIiBmb250LXNpemU9IjE4Ij4xLzEgY2x1c3RlcnM8L3RleHQ+CiAgPC9nPgo8L3N2Zz4K)

## 04 · Control spending as work runs.

[View this section](https://inspiral.dev/shared-operations/#spending)

**Copy, evidence and disclosures**

- Inspiral checks the available budget before an AI request and records usage afterward.
- No funds reserved at this point
- Inspect usage and limits
- 30 of 31 retained runs reported usage and cost. The reported runs recorded 490 AI calls, 2,513,610 tokens and US$9.07 calculated cost. That total has a different scope from the global budget balance.
- Meaning accounted for 308 calls and 65% of tokens. Knowledge Farm accounted for 144 calls and 34% of tokens, with partial retained usage. Source Readiness accounted for 38 calls and 1% of tokens. A separate Knowledge Discovery run recorded two calls, 12,313 tokens and US$0.03 calculated cost within its allowance.
- Task limits, run allowances, shared provider credits and approval thresholds govern new work and retries. Inspiral reserves an allowance before a call and reconciles recorded usage afterward. Spending authority applies to the affected run. Confirmed unused reservations are released. Uncertain execution stays reserved until resolved. Calculated cost depends on retained usage and pricing, and provider invoices may differ.

**Actions and evidence links**

- [Spending authority](https://inspiral.dev/human-ai-accountability/#vp-06)

## 05 · Which work is waiting?

[View this section](https://inspiral.dev/shared-operations/#decisions)

**Copy, evidence and disclosures**

- A flagged passage can hold up the work that depends on it while other assessments continue.
- Inspect the hold
- The supporting reference was flagged because the report’s external sources had not been independently revalidated for this draft. The recorded approval message was a draft before submission. It does not show approval or continuation.
- A separate Inbox example showed 144 items requiring action. A Meaning run sent 74 findings to the Inbox. Those are distinct records.
- See who decides about the passage

**Visual meaning**

- Recorded Meaning review finding in the Inbox

**Existing media**

- [inbox-finding.webp](https://inspiral.dev/shared-operations-assets/inbox-finding.webp)

**Actions and evidence links**

- [See who decides about the passage](https://inspiral.dev/human-ai-accountability/#vp-03)

## 06 · What survives a stop?

[View this section](https://inspiral.dev/shared-operations/#recovery)

**Copy, evidence and disclosures**

- The record shows how many statements were prepared for search before cancellation.
- Inspect retry, recovery and cancellation
- A cancellation request starts a controlled stop. The run reaches Cancelled when its conditions settle. Its 150 completed statement vectors remain visible. This record does not establish a successful restart.
- Retries must meet current task and spending rules. Uncertain outcomes must be resolved before affected work repeats. A separate Meaning recovery example shows how retained results can avoid repeating confirmed work.

**Visual meaning**

- Recorded Cancelled status

**Existing media**

- [cancelled-status.webp](https://inspiral.dev/shared-operations-assets/cancelled-status.webp)

**Actions and evidence links**

- [Meaning recovery example](https://inspiral.dev/architecture#workflow)

## 07 · Spot unusually long runs.

[View this section](https://inspiral.dev/shared-operations/#evidence)

**Copy, evidence and disclosures**

- Compare a run’s elapsed time with other completed runs to identify where investigation may be needed.
- Elapsed time includes waits.
- Inspect timings
- The Meaning summary AI task measured 41m 46s. Deterministic task time was not measured. Task durations may overlap and can include time outside the provider. The comparison alone does not establish the cause of the delay.
- The recorded chart shows completed run durations, oldest to newest.

**Visual meaning**

- Completed run elapsed times, including a 53-second median

**Existing media**

- [performance-elapsed.webp](https://inspiral.dev/shared-operations-assets/performance-elapsed.webp)

**Actions and evidence links**

- [Open the full-size elapsed chart ↗](https://inspiral.dev/shared-operations-assets/performance-elapsed.webp)

## 08 · Inspect the work behind the result.

[View this section](https://inspiral.dev/shared-operations/#run-record)

**Copy, evidence and disclosures**

- 74 findings sent to Inbox
- See what ran, what it consumed and what still needs attention.
- Inspect this run
- The run recorded 40 extraction calls and 91 semantic validation calls. It completed processing 591 objects and sent 74 findings for review. The record does not show whether reviewers resolved those findings. Completing the work does not qualify the knowledge for reuse. Governance standards guide these checks.

**Actions and evidence links**

- [Governance standards](https://inspiral.dev/governance#standards)
- [What makes a result eligible? ↗](https://inspiral.dev/quality-control)

## FAQ · Common questions

[View this section](https://inspiral.dev/shared-operations/)

**Supporting headings**

- When can a task retry?
- What happens when I cancel a run?
- Is the calculated AI cost my provider bill?
- Does a completed run mean the knowledge is correct?

**Copy, evidence and disclosures**

- The task rules must allow another attempt, and AI retries must fit the current spending limits. If an earlier call may have run, its outcome must be resolved before another call is authorized.
- Your request starts a controlled stop. The run shows Cancelled once active work and unresolved outcomes are settled and the workflow’s cancellation conditions are met.
- Inspiral calculates cost from recorded usage and pricing. Missing usage or pricing can leave the total incomplete, and your provider’s invoice may differ.
- Completion means the workflow has settled its required work. Judging whether to reuse a conclusion also requires checking its sources and qualifications. See what Quality & Control checks.

**Actions and evidence links**

- [See what Quality & Control checks.](https://inspiral.dev/quality-control)

## Reading and interaction requirements

Keep the existing mobile-first order, media and evidence boundaries. At 200% text, allow wrapping and vertical growth; avoid fixed-height text containers. Keep screenshot enlargement, pan and zoom controls keyboard accessible where present. The headline supplies the first-glance signal; evidence details remain available without crowding the introduction.
