# Inspiral website plan

**Preserve the existing Home story.** Help visitors recognize that ShiftBy built and uses Inspiral and that it serves as a non-commercial reference architecture. Keep “Build on what your business already knows.” as the opening headline.

**Working description** — ShiftBy uses Inspiral to develop and reuse its own organizational knowledge. Inspiral is also a non-commercial working reference architecture showing how ShiftBy implements selected aspects of Organizational Memory, Bounded AI and Human–AI Accountability.

## Scope and decisions

- Baseline [25c64fb](https://github.com/inspiral-dev/inspiral.web.dev/commit/25c64fb). Preserve 23 existing routes. Add Inside Inspiral and the ShiftBy working case for 25 in total. Step 10B proposed 24. The additional route is the existing Human–AI Accountability page.
- Website planning only. Preserve product behaviour, recorded examples, existing URLs, fragment links, FAQs and media. The four frozen pages are references for the rest of the work.
- ShiftBy defines the capabilities and governance direction, assesses organizational risk and owns advisory services. Inspiral demonstrates technical standards and records evidence. Explain the role of the consuming application and the person authorized to decide.
- [Public Website in Spaces][hub] holds the storyboards. **Storyboard** links open a matching page. **Brief** links open the numbered section's parent document in Spaces. No dedicated storyboard was located for those routes. Check the hub before creating one and replace the brief link here when available. Older boards guide design. Reconcile their claims with the [current plan][plan] and [positioning][bridge].

## Delivery order

| Wave | Work | Exit condition |
| --- | --- | --- |
| 1 | Home positioning and About | Home retains its eight viewports and makes ShiftBy’s role clear. About explains the relationship and directs advisory enquiries to ShiftBy. |
| 2 | Solution Architecture and Inside Inspiral | A visitor can move from business purpose to an implemented mechanism and its evidence. |
| 3 | ShiftBy working case, then Use Cases | The actual case is distinguishable from the five illustrative scenarios before opening a card. |
| 4 | Applications | A visitor can choose direct inspection, a question to AI or a governed production workflow. |
| 5 | Knowledge | One example can be traced from a passage to a qualified finding and later reuse. |
| 6 | Illustrative scenarios and resources | Each page identifies the evidence, its limits and the next human decision or next destination. |
| 7 | Navigation, reciprocal links and release review | All destinations resolve, including old deep links. Compare the four frozen pages with the baseline. |

Use the [existing Home storyboard][b1] and [live homepage](https://inspiral.dev/) as the baseline for sequence, copy, visuals and interactions. Use [Step 10B.3][ia] to check content coverage. Start with the identity clarification and existing destinations. Add the Inside Inspiral link after wave 2 and the ShiftBy case after wave 3, once each destination is available.

## 1. Identity

### Home · `/` · Focused positioning update · [Storyboard][b1]

**Intent** — How does Inspiral help people and AI agents reuse business knowledge, and where does ShiftBy use it?

**Objective** — Visitors understand the benefit in the first three seconds, recognize ShiftBy as the builder and user of this non-commercial reference architecture, and can find a working example. The existing “See how it works” action still leads to Why Inspiral.

**Design baseline** — Preserve the eight main viewports in order, the Beyond Document Q&A transition after VP02 and the two supporting bands. Keep the current typography, illustration sizes, animation timing, demonstrations and primary actions. Fit any new context into the locations below without adding a viewport.

| Existing section | Three-second takeaway | Scope |
| --- | --- | --- |
| 01 · Hero | People and AI agents can reuse business knowledge | Keep the headline, supporting copy, knowledge stack and action. Test one short identity line, “ShiftBy built this non-commercial reference architecture and uses it in its own work.” |
| 02 · Why Inspiral | Records can outlast their context | Preserve the problem, connected context illustration and transition to Meaning. |
| 03 · Meaning | One passage can yield several reusable meanings | Preserve the animated source examples and categories. |
| 04 · Knowledge Discovery | Research reveals supported connections | Preserve the example, animation and relationship to Meaning. |
| 05 · Organizational Memory | Retained context helps with the next task | Preserve the layered illustration and source connections. |
| 06 · Use the Knowledge | Ask, explore and reuse | Keep the ChatGPT and ContentStudio tabs and recordings. Test a text link to direct inspection in Inspiral App alongside existing links. |
| Use-case band after VP06 | Distinguish working use from possible applications | Lead with a separately labelled ShiftBy case when available. Retain all five illustrative scenarios. Keep detailed figures on the case page. |
| 07 · Quality & Control | Tasks have limits, evidence is checked and people decide | Keep the illustration and Quality & Control action. Test contextual links to Governance and Human–AI Accountability. |
| 08 · Shared Operations | Inspect progress, usage and work awaiting review | Preserve the recorded run, cost, findings and existing action. |
| Technology band after VP08 | Inspect the architecture ShiftBy uses | Keep the technology examples and Architecture link. Reinforce the reference purpose here and link to Inside Inspiral when available. |

**Mobile acceptance** — Compare before and after at 320, 390 and 440 px, with enlarged text and on desktop. At 390 × 844 keep the hero action visible on entry. Keep both VP06 demos usable and check that VP07’s main action remains easy to find. If the identity line crowds the hero, shorten it and place the fuller explanation in the technology band. If secondary links crowd the story, use navigation instead. Preserve the existing illustrations and text sizes.

### About · `/about` · Revise · [Brief 10B.12][ia]

**Intent** — Who is responsible for this work and who can help my organization?

**Objective** — A reader can distinguish the founder's experience, ShiftBy's advisory role and Inspiral's technical role, then follow the appropriate contact link.

**Keep and change** — Keep the founder story. Connect the recurring problem of lost context to ShiftBy's own use. Explain enterprise adaptation and the non-commercial scope. Link to the working case and ShiftBy.

## 2. Architecture

### Solution Architecture · `/architecture` · Expand · [Brief 10B.6][ia]

**Intent** — How does a business requirement become a governed workflow?

**Objective** — A reader can follow one example across Business, Data & Knowledge, Application & AI, and Technology Architecture and identify where a person decides.

**Keep and change** — Keep the Swift, Temporal, model, NornicDB and MCP examples and their anchors. Start with the task and its owner. Trace evidence, execution and recovery. Link to Governance for responsibilities and Inside Inspiral for implementation detail.

### Inside Inspiral · `/inside-inspiral` · New · [Brief 10B.8][ia]

**Intent** — What has actually been built and how can I check it?

**Objective** — For each listed mechanism, a technical reader can identify its purpose, evidence, maturity, scope and any counting rule.

**Build** — Organize verified examples by foundation workflows, agent tasks, assessments, access, ContentStudio and operations. Distinguish configured from executed and evaluated from recurring use. Link to the relevant owner page. Publish only reconciled figures.

## 3. Actual business use

### ShiftBy working business case · `/use-cases/shiftby` · New · [Brief 10B.9][ia] · [Evidence][value]

**Intent** — How does ShiftBy use qualified knowledge in its own work?

**Objective** — A visitor can trace one source through a qualified cluster to an article, see what was checked and identify who authorized publication when supported by evidence.

**Build** — Start with recurring research and communication needs. Show the recorded lineage, reuse, correction, grounding and human authority. The December snapshot associates nine consumed clusters with 54 proposals, 35 opportunities, 34 briefs and 34 retained articles. Verify scope and public clearance before using figures. Avoid inferring conversion, publications, savings or ROI from these counts. Keep internal cost assumptions private.

### Use Cases · `/use-cases` · Revise · [Storyboard][b9]

**Intent** — Which example shows actual operation and which helps me imagine an adaptation?

**Objective** — Visitors identify the ShiftBy case and the status of each illustrative scenario before clicking.

**Keep and change** — Retain the five scenario questions. Give ShiftBy a separate lead position with a working-case label. Introduce illustrative applications as design possibilities and route business enquiries to ShiftBy.

## 4. Applications

### Inspiral App · `/inspiral-app` · Expand · [Brief 10B.5][ia]

**Intent** — How can I inspect knowledge directly?

**Objective** — The visitor can distinguish a ranked search result from an inspected path and locate the source and qualification without needing a generated answer.

**Keep and change** — Keep the native macOS workflow from source preparation through Meaning and cluster development. Show a recorded Knowledge Explorer search, selection of a ranked result and inspection of the exact cluster and path in Knowledge Discovery. Label the example as verified in development. Link to Knowledge Explorer for the detailed search sequence.

### Knowledge MCP · `/knowledge-mcp` · Clarify · [Brief 10B.5][ia]

**Intent** — What can an external agent inspect and where does its authority end?

**Objective** — Readers can distinguish retrieval, inspection, passage permission and the agent's interpretation.

**Keep and change** — Keep the read-only internal ChatGPT example. Connect it to ShiftBy's use, the denied passage and the insufficient-evidence answer. Identify the consuming application's responsibility. Link to Quality & Control.

### ContentStudio · `/contentstudio` · Expand · [Brief 10B.10][ia]

**Intent** — How does one qualified finding lead to several possible business outputs?

**Objective** — A visitor can trace one reviewed article, distinguish article checks from source grounding and identify the human publication decision.

**Keep and change** — Keep six proposals, the recorded article and its six checks. Add audience selection, earlier assessments, bounded correction, separate grounding, metadata, Explain and Ask. Verify the seven production stages against implementation records. Identify Explain usage as unverified and Ask evidence as controlled evaluation where applicable. Link to the working case for aggregate results.

### Knowledge Explorer · `/knowledge-explorer` · Revise · [Brief 10B.5][ia]

**Intent** — How can I search qualified knowledge in my own words and check what a result supports?

**Objective** — Visitors can distinguish a ranked candidate from an inspected finding. They can follow one result to its relationships, conditions and source without requiring a generated answer.

**Keep and change** — Present Knowledge Explorer as implemented native search in the Inspiral App. Replace the proposed answer flow with a recorded question, ranked candidates and the selected cluster in Knowledge Discovery. Explain that more matches may exist. Keep the evidence path and link to Knowledge MCP for external ChatGPT access. Distinguish development verification from public availability.

**Ranking** — Inspiral’s Search API sends the question and its embedding to NornicDB, which combines keyword and vector rankings. Inspiral checks each candidate’s eligibility and requests optional reranking from NornicDB. If the reranker is unavailable, eligible candidates retain their hybrid order.

## 5. Knowledge

| Page and action | Intent | Objective and change |
| --- | --- | --- |
| [Meaning][b2] · `/meaning` · Expand | How is a passage turned into a business meaning? | A reader can explain why the recorded Problem fits its source. Keep the passage. Show readiness, assigned business definitions and the difference between structural validity and semantic fidelity. Link to the checks. |
| [Knowledge Discovery][b12] · `/knowledge-discovery` · Expand | What relationship does the evidence support? | Readers can identify direction, predicate, purpose and qualification on one confirmed path. Keep the handover. Show how a new question arises. Separate executed Explain work from future purposes and broader discovery. |
| [Organizational Memory][b11] · `/organizational-memory` · Clarify | What can someone safely carry into the next task? | A reader can trace a retained finding to the source, see prior conditions and identify what requires fresh judgment. Keep the cluster and handover. Link to ShiftBy for the wider organizational capability. |

## 6. Illustrative scenarios and resources

Each linked scenario title opens its Spaces storyboard. Keep the illustrative label visible on entry. Show one further use of the same evidence and the person responsible for reassessing it. Retain existing source dates and limitations.

| Scenario and route | Intent | Objective and change |
| --- | --- | --- |
| [Legal & Policy][b0] · `/use-cases/legal-policy` | Which authority and facts matter to a new matter? | Follow the existing limitation question into a memo. Show what a lawyer must verify before reusing the analysis. |
| [Research & Development][b10] · `/use-cases/research-development` | Does prior testing support a new product claim? | Identify the formulation, missing test and next research decision. Carry the hydration example into a further study. |
| [Supply Chain][b4] · `/use-cases/supply-chain` | Can another supplier or route cover the shortfall? | Compare options against specification, timing and permissions. Show what the planner can reuse in a later sourcing decision. |
| [Cybersecurity][b8] · `/use-cases/cybersecurity` | Which partner access requirements apply? | Trace a requirement to scope and evidence. Carry it into an architecture review with the remaining approval visible. |
| [HR Policy][b13] · `/use-cases/hr-policy` | Which guidance changes for each cohort? | Trace dates to the affected wording. Show the HR decision required before updating guidance and training. |

| Resource and route | Intent | Objective and change |
| --- | --- | --- |
| Overview · `/overview` · [Brief 10B.12][ia] | What will the walkthrough demonstrate? | Identify the three capabilities and ShiftBy's use before playback. Add concise framing and a link to the case. Review the existing recording before proposing media edits. |
| Video Walkthroughs · `/product-videos` · [Brief 10B.12][ia] | Which demonstration answers my question? | Choose by task and maturity. Retain all four recordings, captions and URLs. Check each description against the demonstration, including the specific publication example. |
| Roadmap · `/roadmap` · [Brief 10B.12][ia] | What works today and what remains proposed? | Distinguish current business use, development verification, controlled evaluation and plans. Identify Knowledge Explorer as implemented native search. Reconcile internal MCP, Explain and Ask ContentStudio with the application pages. |

## Frozen pages and evidence ownership

Keep the eight viewports on each page. Use these links for review and regression checks. Only revisit Governance's assurance disclosure if the approved ShiftBy explanation adds something material.

| Page and storyboard | Intent | Success criterion |
| --- | --- | --- |
| [Governance by Design & Standards][b17] · `/governance` | Who sets the rules and how are they implemented? | Trace four domains and nine standards to examples. Keep Risk, Compliance & Assurance across all domains. Identify ShiftBy as the assessor and Inspiral as an evidence source. |
| [Quality & Control][b16] · `/quality-control` | What makes a finding eligible for reuse? | Distinguish request authorization, structure, semantic checks and qualification. Keep the 17 checks scoped to Explain. |
| [Human–AI Accountability][b14] · `/human-ai-accountability` | Who decides and what did that decision change? | Separate AI assessment, application checks, human authority and actual continuation. Distinguish global usage from run approval. |
| [Shared Operations][b15] · `/shared-operations` | How does work progress, wait and recover? | Locate execution, spending and run evidence. Processing 591 objects and routing 74 findings does not establish review closure. |

Use the [Governance master][gov] to check terminology. The following groups identify where readers can inspect each standard. Several standards may apply to one decision.

| Domain | Standards to demonstrate | Evidence destination |
| --- | --- | --- |
| Data & Knowledge Governance | Organizational Memory & Reuse, Quality & Qualification, Lineage & Traceability | Retained cluster, passage checks and recorded article lineage |
| AI Governance — Bounded AI | Bounded Agentic Standard, Security & Access Control | Assigned task, permitted inputs, approved destination and scoped passage access |
| Human–AI Accountability | Human–AI Accountability | Passage, meaning, spending and publication decisions |
| Technology & Architecture Governance | macOS Central Mechanism, Flow Execution & Observability, AI FinOps | Shared Swift rules, checkpoints, elapsed time and reconciled usage |

The [RMF adoption record][rmf] describes ShiftBy's initial NIST-informed organizational baseline with outstanding work. Keep control design, observed operation and exercised authority distinct. A recorded run cannot establish certification, compliance or resolution of outstanding actions.

## 7. Navigation and release

Use the [Spaces sitemap][nav] as the existing reference and [Step 10B.1 and 10B.12][ia] for the proposed grouping. Preserve the dedicated Accountability destination.

- **Knowledge** — Meaning, Knowledge Discovery, Organizational Memory.
- **Applications** — Inspiral App, Knowledge MCP, ContentStudio. Link to Knowledge Explorer from Inspiral App and Inside Inspiral VP05.
- **Architecture** — Solution Architecture, Governance, Human–AI Accountability, Quality & Control, Shared Operations, Inside Inspiral.
- **Use Cases** — ShiftBy working case followed by five illustrative cases.
- **Resources** — Overview, Video Walkthroughs and Roadmap. Keep About directly accessible and the logo linked to Home.
- **Footer** — Carry the dual role and an explicit external Enterprise advisory link to ShiftBy.sg. Verify reciprocal destinations before linking. Reconcile the separate local footer draft before implementation.

### Repeat for each page

1. Open the linked board or prepare the missing board in [Public Website][hub]. Record the route, intent, observable objective, three-second takeaway per viewport, evidence source and next action.
2. Check claims against the [register][claims], [FAQs][faq] and [critique][critique]. Distinguish working examples from illustrations. Record open holds and omit unsupported claims from public copy.
3. Review the responsive visual storyboard before implementation. Assess what a visitor sees before opening disclosures. Preserve links, captions, source references and qualifications.
4. Verify with Playwright at 320, 390 and 440 px, enlarged text, tablet and 1440 px desktop. Capture geometry and screenshots. Check keyboard access, disclosures, media controls, destination anchors and adjacent pages.
5. Run the production build. Check metadata, sitemap, navigation and redirects. Record review evidence and the frozen commit before moving on.

## Acceptance checks for the remaining work

Use the waves for sequencing and these priorities for scope. P1 covers Home, About, Solution Architecture, Inside Inspiral, the ShiftBy case, Use Cases, Inspiral App and ContentStudio. P2 covers the three Knowledge pages, Overview and Roadmap. P3 covers MCP, Explorer, the five scenarios and Video Walkthroughs. Keep Governance frozen pending a specific assurance clarification. Preserve the other three frozen pages.

### Evidence and release decisions

- For every proposed public assertion, record the supporting source or claim ID, version or date, scope, status, owner and release decision with its storyboard. Internal acceptance of the register and FAQs does not clear publication. Reconcile against the implementation and applicable holds before publishing. Omit unsupported or uncleared assertions. Keep source documents and private records out of public links.
- Label examples precisely. Implementation shows a mechanism exists. Development verification shows a scoped check. A demonstration shows a particular result. Recurring use requires operating evidence. Keep controlled evaluation, configured but unexecuted options, unknown outcomes, illustrative adaptations and future plans distinct. Verify human actions separately from available controls.
- Inside Inspiral alone owns the consolidated engineering counts. Reconcile against the inventory cited in Step 10B.8. Its 39 Article assessment dimensions plus six grounding dimensions are included in 157. Keep the six Article checks and 17 Explain checks separate from those dimensions. Avoid claims about test coverage or effectiveness. Withhold raw records, internal instructions, credentials and sensitive identifiers.
- The ShiftBy case alone owns consolidated operating figures. Keep foundation, consumption, approval and publication records separate. Include held outcomes. If model expenditure is cleared, document the dated corpus, denominator, assumptions and exclusions from Step 7A. Never infer an invoice, client price or savings. Exclude founder rates and investment estimates.

### Page-specific checks before freezing a storyboard

| Pages | Verify in the storyboard |
| --- | --- |
| Home and About | Use the existing Home examples to show how retaining context reduces repeated work. Explain wider business benefits on About and in the working case. Distinguish intended benefits from measured outcomes. Keep advisory enquiries with ShiftBy. |
| Solution Architecture and Inside Inspiral | Show which responsibilities transfer to another enterprise and which depend on macOS, SwiftData, Temporal, the model, storage and API choices. Trace a human intervention through to its recorded effect. Keep the inventory behind the architecture explanation. |
| Meaning, Discovery and Memory | Show direct reuse of a meaning without requiring a cluster. Keep Source Readiness within Meaning and Architecture. Distinguish local taxonomy from universal definitions. Show relationship direction, traversal and current Explain scope. Separate future cross-source, cross-cluster and cross-purpose research from observed results. Retention alone does not renew qualification. |
| Inspiral App, MCP and Explorer | Verify that Knowledge Explorer shows native search with NornicDB ranking, Inspiral eligibility checks and exact evidence inspection. Keep experimental native assistants outside the public inventory. |
| Inside Inspiral VP05 | Group access under Inspiral App (including Knowledge Explorer), ContentStudio (including Explain and Ask ContentStudio) and external ChatGPT via scoped Knowledge MCP. Preserve the permissions disclosure. |
| ContentStudio and ShiftBy case | Show an example of body or title correction, reassessment and grounding before human authorization. Present metadata as a separate workflow. Separate one-shot Explain from conversational Ask. Treat social, training and multimedia derivatives as opportunities requiring new evidence, rights checks and human authorization. |
| Use Cases | Add education and enterprise modernization as illustrative opportunities within the overview. Keep five detailed scenarios. |
| Legal, R&D and Supply Chain | Require lawyer review of authority and currentness. Preserve the F-12 four-hour versus F-19 24-hour distinction and flag scientific, quality and regulatory review for new formulation or cost hypotheses. Recheck stock, capacity and delivery before recommending a sourcing alternative. |
| Cybersecurity and HR | Explain why an old exception may not transfer to a new portal. Keep the company addendum fictional and verify dates, eligibility and HR or legal sign-off before downstream reuse. |
| Resources | Compare the narrated examples with their captions, evidence and maturity labels. Preserve the current media masters. Record any media corrections separately. |

### Proposed cross-site destinations

Select the relevant link for the visitor's task. These are planned ShiftBy.sg destinations from the [combined route register][ia]. Verify each destination and its reverse route before publishing. Keep links out of the public UI until available.

| From Inspiral | ShiftBy.sg destination |
| --- | --- |
| Home, About, header and footer | ShiftBy homepage for advisory context, /contact for enquiries |
| Knowledge pages | /capabilities/organizational-memory or /services#enterprise-knowledge-context-architecture |
| Architecture, App, ContentStudio, MCP | /services#ai-agentic-solution-architecture or the knowledge architecture service for readiness |
| Governance | ShiftBy.sg/governance or /services#ai-governance-quality-architecture |
| Quality and Operations | Governance service above, /capabilities/bounded-ai or /capabilities/human-ai-accountability as applicable |
| Inside Inspiral | /services or /contact |
| Working case | /business-value, /resources or /contact |
| Illustrative cases | /business-value, relevant service section or /contact |

Check the reciprocal links against Step 10 Common. Coordinate them with the ShiftBy owner. Preserve Architecture anchors #source-readiness, #meaning, #workflow, #knowledge, #native-experience and #mcp or provide aliases. Check breadcrumbs, structured data, old media URLs and the mobile menu. Keep each governance link on its intended domain.

## Source index

- [Integrated plan][plan] · [Positioning and architectural bridging][bridge] · [Combined website information architecture][ia]
- [Inspiral Governance][gov] · [ShiftBy RMF v1.0][rmf] · [Claims & Evidence Register][claims]
- [ShiftBy FAQs][faq] · [ShiftBy Critique][critique] · [Business value and article economics][value]

[hub]: https://chatgpt.com/space/page_a9715a0d759c81918135a59c9743af63
[nav]: https://chatgpt.com/space/page_608515de87cc8191a9d88cec24e49ffc
[gov]: https://chatgpt.com/space/page_dd6ea02f92f881919b21dcfee1312f74
[plan]: https://chatgpt.com/space/page_36974bfbcda081918f32cc352f97163c
[rmf]: https://chatgpt.com/space/page_8f772c1697648191a31e7094da276e8f
[claims]: https://chatgpt.com/space/page_21df969830448191beac3f95404de55e
[faq]: https://chatgpt.com/space/page_4aeb6213d1d0819191fc6663c9896307
[critique]: https://chatgpt.com/space/page_1a753b4e523881919a417d1401353e6f
[ia]: https://chatgpt.com/space/page_b551b2f4020c8191a5a54128b867387b
[bridge]: https://chatgpt.com/space/page_9e8f823090c08191931f4275b2a0a9c7
[value]: https://chatgpt.com/space/page_c1618832f2188191ab7cea0c9a821328
[b0]: https://chatgpt.com/space/page_721759ff6cf08191b4229e4ab484345e
[b1]: https://chatgpt.com/space/page_0ace68eb26008191a905634402db0265
[b2]: https://chatgpt.com/space/page_2bddb5420b20819187237a70fcdb5d13
[b4]: https://chatgpt.com/space/page_d567792070a88191909ff9def15c5b64
[b8]: https://chatgpt.com/space/page_59975c0309e48191bc28b6a39a00e81a
[b9]: https://chatgpt.com/space/page_fb276ebea2d881918f51ca30110ef70f
[b10]: https://chatgpt.com/space/page_6e5a90151b98819196e0a871bbbf6422
[b11]: https://chatgpt.com/space/page_25464f1ee91081918ebf5760eaac70d5
[b12]: https://chatgpt.com/space/page_79ca5849d8d0819196af1910c616b52a
[b13]: https://chatgpt.com/space/page_462d905335b88191b071d8ab9f9be484
[b14]: https://chatgpt.com/space/page_667032447dc08191a294c89ae44f6f43
[b15]: https://chatgpt.com/space/page_e7a677e323388191851701105e461888
[b16]: https://chatgpt.com/space/page_c2a580c9066481918e1e03c2d408b844
[b17]: https://chatgpt.com/space/page_f7edd506a3848191b1bef814b292981a
