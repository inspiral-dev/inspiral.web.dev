# Knowledge Explorer — implemented storyboard

Approved website baseline: `ca5092822bb6c7d08c59677986eaa5028d749e4b`. [Live page](https://inspiral.dev/knowledge-explorer/).

This records the implemented page, including disclosure copy and supporting sections. It is not a new design or a claim that every detail is visible on first paint. Existing evidence and availability qualifications remain part of the story.

## 01 · Search in your own words.

[View this section](https://inspiral.dev/knowledge-explorer/)

**Copy, evidence and disclosures**

- Ask “What is the definition of Bounded AI?” In the Inspiral Mac app, Knowledge Explorer returns a ranked list of knowledge clusters. Each one connects related meanings to their source.
- Recorded in development on macOS. This example shows the search experience inside ShiftBy’s reference implementation.

**Existing media**

- [knowledge-search.png](https://inspiral.dev/inspiral-app-assets/knowledge-search.png)

**Actions and evidence links**

- [How the search works ↓](https://inspiral.dev/knowledge-explorer/#matches)
- [Enlarge Knowledge Explorer screenshot](https://inspiral.dev/inspiral-app-assets/knowledge-search.png)

## 02 · What counts as a match?

[View this section](https://inspiral.dev/knowledge-explorer/#matches)

**Copy, evidence and disclosures**

- Why does a search for a definition return a result about control? The words “Bounded AI” identify the topic. A cluster about who chooses the next action can also help explain what those boundaries mean.
- Match words and meaningNornicDB combines keyword matches with results that are similar in meaning to the question.
- NornicDB combines keyword matches with results that are similar in meaning to the question.
- Check eligibilityInspiral checks which clusters qualify for the results.
- Inspiral checks which clusters qualify for the results.
- Order the resultsAn optional second ranking pass can refine the order. If unavailable, the qualifying results keep their combined ranking.
- An optional second ranking pass can refine the order. If unavailable, the qualifying results keep their combined ranking.

## 03 · Which result fits?

[View this section](https://inspiral.dev/knowledge-explorer/)

**Copy, evidence and disclosures**

- Compare what each result covers. For a definition, look for the boundaries that reduce drift. To understand how those boundaries work in practice, open the first result about discretion and control.
- More matches may exist beyond the results shown.
- Applying Bounded AI to specialized tasks and agents according to discretion and control, rather than specialization

**Existing media**

- [knowledge-search.png](https://inspiral.dev/inspiral-app-assets/knowledge-search.png)

**Actions and evidence links**

- [Enlarge Control screenshot](https://inspiral.dev/inspiral-app-assets/knowledge-search.png)

## 04 · Who acts next?

[View this section](https://inspiral.dev/knowledge-explorer/)

**Copy, evidence and disclosures**

- The first result opens in Knowledge Discovery. It shows when Bounded AI applies. Select Capability for the definition or Condition to see who can choose the next action.
- Bounded AI is the organizational capability to reduce drift in AI tasks, AI agents and coordinated workflows by establishing and maintaining explicit boundaries for their inputs, reasoning responsibilities, execution flow, outputs and resource use.

**Existing media**

- [bounded-capability.png](https://inspiral.dev/inspiral-app-assets/bounded-capability.png)

**Actions and evidence links**

- [How clusters are qualified →](https://inspiral.dev/knowledge-discovery)
- [Enlarge Capability screenshot](https://inspiral.dev/inspiral-app-assets/bounded-capability.png)

## 05 · Keep exploring.

[View this section](https://inspiral.dev/knowledge-explorer/)

**Copy, evidence and disclosures**

- Use Back to Search Results to explore a different angle, such as which inputs an AI task can use.
- For a question through ChatGPT, ShiftBy also has a separate internal connection through Knowledge MCP.
- The selected cluster includes a way back to the ranked list.

**Existing media**

- [bounded-capability.png](https://inspiral.dev/inspiral-app-assets/bounded-capability.png)

**Actions and evidence links**

- [Explore the Inspiral App →](https://inspiral.dev/inspiral-app)
- [See how Knowledge MCP works →](https://inspiral.dev/knowledge-mcp)
- [Enlarge Back to Search Results screenshot](https://inspiral.dev/inspiral-app-assets/bounded-capability.png)

## Reading and interaction requirements

Keep the existing mobile-first order, media and evidence boundaries. At 200% text, allow wrapping and vertical growth; avoid fixed-height text containers. Keep screenshot enlargement, pan and zoom controls keyboard accessible where present. The headline supplies the first-glance signal; evidence details remain available without crowding the introduction.
