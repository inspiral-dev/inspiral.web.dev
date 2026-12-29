# Solution Architecture — implemented storyboard

Approved website baseline: `ca5092822bb6c7d08c59677986eaa5028d749e4b`. [Live page](https://inspiral.dev/architecture/).

This records the implemented page, including disclosure copy and supporting sections. It is not a new design or a claim that every detail is visible on first paint. Existing evidence and availability qualifications remain part of the story.

## Page introduction and supporting content

- Third-party names and logos shown on this page belong to their respective owners. Their use identifies technologies used by Inspiral and does not imply endorsement.

## 01 · How Inspiral brings knowledge and AI together.

[View this section](https://inspiral.dev/architecture/#overview)

**Copy, evidence and disclosures**

- Teams build and check business knowledge for people and AI agents to use.
- ShiftBy’s non-commercial reference architecture.
- Explore the workflows
- Apple and OpenAI provide models. NornicDB stores knowledge, SwiftData saves local records and Temporal coordinates work.
- Controlled agentic workflows
- Two uses of the same knowledge
- Models, Swift and Temporal support these workflows.

**Actions and evidence links**

- [Who decides? ↓](https://inspiral.dev/architecture/#business)
- [Source readiness ↓](https://inspiral.dev/architecture/#source-readiness)

## 02 · The editor controls the wording

[View this section](https://inspiral.dev/architecture/#business)

**Copy, evidence and disclosures**

- How the editor checks the claim
- The editor follows the draft back to its brief and supporting knowledge. Does the source support the wording and its limits? Accepting the wording leaves publication undecided.

**Actions and evidence links**

- [Read the source ↓](https://inspiral.dev/architecture/#source-readiness)

## 03 · Is the passage ready to use?

[View this section](https://inspiral.dev/architecture/#source-readiness)

**Copy, evidence and disclosures**

- On-device processing and embeddings
- When a passage needs review, the affected work waits.
- Inspiral keeps the passage with its source.
- Preparing a passage for retrieval leaves its interpretation open. A reviewer may need to decide whether the passage can proceed.

**Actions and evidence links**

- [Check the interpretation ↓](https://inspiral.dev/architecture/#finding)

## 04 · From passages to knowledge clusters.

[View this section](https://inspiral.dev/architecture/#finding)

**Copy, evidence and disclosures**

- Each cluster connects related meanings with the evidence behind them.
- Use the finding ↓
- Explore search and meaning extraction
- OpenAI assists with extraction. Inspiral checks the meanings and connections. NornicDB stores qualified knowledge for vector search and graph traversal.
- How qualification works
- Inspiral qualifies this path for explanation. Preserving context can help interpretation. Judgment still matters.
- Meaning checks interpretations against the passage and business definitions. Knowledge Discovery connects validated meanings into knowledge clusters. Qualification depends on purpose and evidence.

**Existing media**

- [svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjQwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI0MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTAxNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNiODg2MGIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgoKICA8IS0tIEJhY2tncm91bmQgY2lyY2xlIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9IjkwIiByPSI4NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMSIvPgoKICA8IS0tIFRocmVlIE5vcm5zIGFzIGludGVyd292ZW4gdGhyZWFkcyAtLT4KICA8IS0tIFVyw7ByIChQYXN0KSAtIExlZnQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gNDAgMTQwIFEgMzAgMTAwIDUwIDcwIFEgNzAgNDAgMTAwIDM1IFEgMTMwIDMwIDE0NSA1NSBRIDE1NSA3NSAxNDAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIFZlcsOwYW5kaSAoUHJlc2VudCkgLSBDZW50ZXIgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTAwIDI1IFEgMTAwIDUwIDg1IDc1IFEgNzAgMTAwIDg1IDEyMCBRIDEwMCAxNDAgMTAwIDE2NSIKICAgICAgICBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhNWYiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgoKICA8IS0tIFNrdWxkIChGdXR1cmUpIC0gUmlnaHQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTYwIDE0MCBRIDE3MCAxMDAgMTUwIDcwIFEgMTMwIDQwIDEwMCAzNSBRIDcwIDMwIDU1IDU1IFEgNDUgNzUgNjAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIEhpZ2hsaWdodHMgLS0+CiAgPHBhdGggZD0iTSA0MiAxMzggUSAzMiAxMDAgNTIgNzIgUSA3MiA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KICA8cGF0aCBkPSJNIDE1OCAxMzggUSAxNjggMTAwIDE0OCA3MiBRIDEyOCA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KCiAgPCEtLSBDZW50cmFsIG5leHVzIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSIxMiIgZmlsbD0idXJsKCNnb2xkR3JhZCkiLz4KICA8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NSIgcj0iOCIgZmlsbD0iIzFlM2E1ZiIvPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIvPgoKICA8IS0tIERlc3Rpbnkgbm9kZXMgLS0+CiAgPGNpcmNsZSBjeD0iNTUiIGN5PSI2NSIgcj0iNSIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIG9wYWNpdHk9IjAuOCIvPgogIDxjaXJjbGUgY3g9IjE0NSIgY3k9IjY1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CiAgPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTQwIiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CgogIDwhLS0gQ29ubmVjdGluZyBsaW5lcyAtLT4KICA8bGluZSB4MT0iNjAiIHkxPSI2NyIgeDI9IjkzIiB5Mj0iODIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgogIDxsaW5lIHgxPSIxNDAiIHkxPSI2NyIgeDI9IjEwNyIgeTI9IjgyIiBzdHJva2U9IiNkNGEwMTciIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjQiLz4KICA8bGluZSB4MT0iMTAwIiB5MT0iMTM1IiB4Mj0iMTAwIiB5Mj0iOTIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgoKICA8IS0tIFRleHQgLS0+CiAgPHRleHQgeD0iMTAwIiB5PSIyMDAiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyOCIKICAgICAgICBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMWUzYTVmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+Tk9STklDREI8L3RleHQ+CiAgPHRleHQgeD0iMTAwIiB5PSIyMjIiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IgogICAgICAgIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMxZTNhNWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxLjUiCiAgICAgICAgb3BhY2l0eT0iMC42Ij5USEUgR1JBUEggREFUQUJBU0UgVEhBVCBMRUFSTlM8L3RleHQ+Cjwvc3ZnPgo=](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjQwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI0MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTAxNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNiODg2MGIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgoKICA8IS0tIEJhY2tncm91bmQgY2lyY2xlIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9IjkwIiByPSI4NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMSIvPgoKICA8IS0tIFRocmVlIE5vcm5zIGFzIGludGVyd292ZW4gdGhyZWFkcyAtLT4KICA8IS0tIFVyw7ByIChQYXN0KSAtIExlZnQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gNDAgMTQwIFEgMzAgMTAwIDUwIDcwIFEgNzAgNDAgMTAwIDM1IFEgMTMwIDMwIDE0NSA1NSBRIDE1NSA3NSAxNDAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIFZlcsOwYW5kaSAoUHJlc2VudCkgLSBDZW50ZXIgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTAwIDI1IFEgMTAwIDUwIDg1IDc1IFEgNzAgMTAwIDg1IDEyMCBRIDEwMCAxNDAgMTAwIDE2NSIKICAgICAgICBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhNWYiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgoKICA8IS0tIFNrdWxkIChGdXR1cmUpIC0gUmlnaHQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTYwIDE0MCBRIDE3MCAxMDAgMTUwIDcwIFEgMTMwIDQwIDEwMCAzNSBRIDcwIDMwIDU1IDU1IFEgNDUgNzUgNjAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIEhpZ2hsaWdodHMgLS0+CiAgPHBhdGggZD0iTSA0MiAxMzggUSAzMiAxMDAgNTIgNzIgUSA3MiA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KICA8cGF0aCBkPSJNIDE1OCAxMzggUSAxNjggMTAwIDE0OCA3MiBRIDEyOCA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KCiAgPCEtLSBDZW50cmFsIG5leHVzIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSIxMiIgZmlsbD0idXJsKCNnb2xkR3JhZCkiLz4KICA8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NSIgcj0iOCIgZmlsbD0iIzFlM2E1ZiIvPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIvPgoKICA8IS0tIERlc3Rpbnkgbm9kZXMgLS0+CiAgPGNpcmNsZSBjeD0iNTUiIGN5PSI2NSIgcj0iNSIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIG9wYWNpdHk9IjAuOCIvPgogIDxjaXJjbGUgY3g9IjE0NSIgY3k9IjY1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CiAgPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTQwIiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CgogIDwhLS0gQ29ubmVjdGluZyBsaW5lcyAtLT4KICA8bGluZSB4MT0iNjAiIHkxPSI2NyIgeDI9IjkzIiB5Mj0iODIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgogIDxsaW5lIHgxPSIxNDAiIHkxPSI2NyIgeDI9IjEwNyIgeTI9IjgyIiBzdHJva2U9IiNkNGEwMTciIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjQiLz4KICA8bGluZSB4MT0iMTAwIiB5MT0iMTM1IiB4Mj0iMTAwIiB5Mj0iOTIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgoKICA8IS0tIFRleHQgLS0+CiAgPHRleHQgeD0iMTAwIiB5PSIyMDAiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyOCIKICAgICAgICBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMWUzYTVmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+Tk9STklDREI8L3RleHQ+CiAgPHRleHQgeD0iMTAwIiB5PSIyMjIiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IgogICAgICAgIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMxZTNhNWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxLjUiCiAgICAgICAgb3BhY2l0eT0iMC42Ij5USEUgR1JBUEggREFUQUJBU0UgVEhBVCBMRUFSTlM8L3RleHQ+Cjwvc3ZnPgo=)

**Actions and evidence links**

- [Inspect the retained finding ↗](https://inspiral.dev/organizational-memory#retained-work)
- [Use the finding ↓](https://inspiral.dev/architecture/#uses)
- [Meaning](https://inspiral.dev/meaning/)
- [knowledge clusters](https://inspiral.dev/knowledge-discovery/#view-8)

## 05 · Three ways to use business knowledge.

[View this section](https://inspiral.dev/architecture/#uses)

**Copy, evidence and disclosures**

- Access controls and ChatGPT example
- Access and draft controls
- Inspiral stores knowledge clusters in NornicDB.
- Develop and inspect knowledge in the Inspiral App. ContentStudio uses knowledge clusters to draft articles. Its bounded AI agents explain saved evidence and answer questions.
- Inspiral checks editorial quality and supporting evidence separately. The editor decides whether to use the draft.
- Through Knowledge MCP, ChatGPT can read authorized knowledge for internal use.
- Inspect a separate ChatGPT example
- The API checks identity and scope. The answer remains subject to human judgment.

**Existing media**

- [svg%3e](data:image/svg+xml,%3csvg%20width='180'%20height='180'%20viewBox='0%200%20180%20180'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='180'%20height='180'%20rx='24'%20fill='black'/%3e%3cmask%20id='mask0_246_1229'%20style='mask-type:luminance'%20maskUnits='userSpaceOnUse'%20x='7'%20y='7'%20width='166'%20height='166'%3e%3cpath%20d='M173%207H7V173H173V7Z'%20fill='white'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_246_1229)'%3e%3cpath%20d='M23.5996%2085.2532L86.2021%2022.6507C94.8457%2014.0071%20108.86%2014.0071%20117.503%2022.6507C126.147%2031.2942%20126.147%2045.3083%20117.503%2053.9519L70.2254%20101.23'%20stroke='white'%20stroke-width='11.0667'%20stroke-linecap='round'/%3e%3cpath%20d='M70.8789%20100.578L117.504%2053.952C126.148%2045.3083%20140.163%2045.3083%20148.806%2053.952L149.132%2054.278C157.776%2062.9216%20157.776%2076.9357%20149.132%2085.5792L92.5139%20142.198C89.6327%20145.079%2089.6327%20149.75%2092.5139%20152.631L104.14%20164.257'%20stroke='white'%20stroke-width='11.0667'%20stroke-linecap='round'/%3e%3cpath%20d='M101.853%2038.3013L55.553%2084.6011C46.9094%2093.2447%2046.9094%20107.258%2055.553%20115.902C64.1966%20124.546%2078.2106%20124.546%2086.8543%20115.902L133.154%2069.6025'%20stroke='white'%20stroke-width='11.0667'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e)
- [svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjQwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI0MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTAxNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNiODg2MGIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgoKICA8IS0tIEJhY2tncm91bmQgY2lyY2xlIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9IjkwIiByPSI4NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMSIvPgoKICA8IS0tIFRocmVlIE5vcm5zIGFzIGludGVyd292ZW4gdGhyZWFkcyAtLT4KICA8IS0tIFVyw7ByIChQYXN0KSAtIExlZnQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gNDAgMTQwIFEgMzAgMTAwIDUwIDcwIFEgNzAgNDAgMTAwIDM1IFEgMTMwIDMwIDE0NSA1NSBRIDE1NSA3NSAxNDAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIFZlcsOwYW5kaSAoUHJlc2VudCkgLSBDZW50ZXIgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTAwIDI1IFEgMTAwIDUwIDg1IDc1IFEgNzAgMTAwIDg1IDEyMCBRIDEwMCAxNDAgMTAwIDE2NSIKICAgICAgICBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhNWYiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgoKICA8IS0tIFNrdWxkIChGdXR1cmUpIC0gUmlnaHQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTYwIDE0MCBRIDE3MCAxMDAgMTUwIDcwIFEgMTMwIDQwIDEwMCAzNSBRIDcwIDMwIDU1IDU1IFEgNDUgNzUgNjAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIEhpZ2hsaWdodHMgLS0+CiAgPHBhdGggZD0iTSA0MiAxMzggUSAzMiAxMDAgNTIgNzIgUSA3MiA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KICA8cGF0aCBkPSJNIDE1OCAxMzggUSAxNjggMTAwIDE0OCA3MiBRIDEyOCA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KCiAgPCEtLSBDZW50cmFsIG5leHVzIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSIxMiIgZmlsbD0idXJsKCNnb2xkR3JhZCkiLz4KICA8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NSIgcj0iOCIgZmlsbD0iIzFlM2E1ZiIvPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIvPgoKICA8IS0tIERlc3Rpbnkgbm9kZXMgLS0+CiAgPGNpcmNsZSBjeD0iNTUiIGN5PSI2NSIgcj0iNSIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIG9wYWNpdHk9IjAuOCIvPgogIDxjaXJjbGUgY3g9IjE0NSIgY3k9IjY1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CiAgPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTQwIiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CgogIDwhLS0gQ29ubmVjdGluZyBsaW5lcyAtLT4KICA8bGluZSB4MT0iNjAiIHkxPSI2NyIgeDI9IjkzIiB5Mj0iODIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgogIDxsaW5lIHgxPSIxNDAiIHkxPSI2NyIgeDI9IjEwNyIgeTI9IjgyIiBzdHJva2U9IiNkNGEwMTciIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjQiLz4KICA8bGluZSB4MT0iMTAwIiB5MT0iMTM1IiB4Mj0iMTAwIiB5Mj0iOTIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgoKICA8IS0tIFRleHQgLS0+CiAgPHRleHQgeD0iMTAwIiB5PSIyMDAiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyOCIKICAgICAgICBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMWUzYTVmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+Tk9STklDREI8L3RleHQ+CiAgPHRleHQgeD0iMTAwIiB5PSIyMjIiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IgogICAgICAgIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMxZTNhNWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxLjUiCiAgICAgICAgb3BhY2l0eT0iMC42Ij5USEUgR1JBUEggREFUQUJBU0UgVEhBVCBMRUFSTlM8L3RleHQ+Cjwvc3ZnPgo=](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMDAgMjQwIiB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI0MCI+CiAgPGRlZnM+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6I2Q0YTAxNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNiODg2MGIiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgoKICA8IS0tIEJhY2tncm91bmQgY2lyY2xlIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9IjkwIiByPSI4NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjIiIG9wYWNpdHk9IjAuMSIvPgoKICA8IS0tIFRocmVlIE5vcm5zIGFzIGludGVyd292ZW4gdGhyZWFkcyAtLT4KICA8IS0tIFVyw7ByIChQYXN0KSAtIExlZnQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gNDAgMTQwIFEgMzAgMTAwIDUwIDcwIFEgNzAgNDAgMTAwIDM1IFEgMTMwIDMwIDE0NSA1NSBRIDE1NSA3NSAxNDAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIFZlcsOwYW5kaSAoUHJlc2VudCkgLSBDZW50ZXIgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTAwIDI1IFEgMTAwIDUwIDg1IDc1IFEgNzAgMTAwIDg1IDEyMCBRIDEwMCAxNDAgMTAwIDE2NSIKICAgICAgICBmaWxsPSJub25lIiBzdHJva2U9IiMxZTNhNWYiIHN0cm9rZS13aWR0aD0iMTIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgoKICA8IS0tIFNrdWxkIChGdXR1cmUpIC0gUmlnaHQgdGhyZWFkIC0tPgogIDxwYXRoIGQ9Ik0gMTYwIDE0MCBRIDE3MCAxMDAgMTUwIDcwIFEgMTMwIDQwIDEwMCAzNSBRIDcwIDMwIDU1IDU1IFEgNDUgNzUgNjAgOTAiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMWUzYTVmIiBzdHJva2Utd2lkdGg9IjEyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuOSIvPgoKICA8IS0tIEhpZ2hsaWdodHMgLS0+CiAgPHBhdGggZD0iTSA0MiAxMzggUSAzMiAxMDAgNTIgNzIgUSA3MiA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KICA8cGF0aCBkPSJNIDE1OCAxMzggUSAxNjggMTAwIDE0OCA3MiBRIDEyOCA0NCAxMDAgMzkiCiAgICAgICAgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAuMTUiLz4KCiAgPCEtLSBDZW50cmFsIG5leHVzIC0tPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSIxMiIgZmlsbD0idXJsKCNnb2xkR3JhZCkiLz4KICA8Y2lyY2xlIGN4PSIxMDAiIGN5PSI4NSIgcj0iOCIgZmlsbD0iIzFlM2E1ZiIvPgogIDxjaXJjbGUgY3g9IjEwMCIgY3k9Ijg1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIvPgoKICA8IS0tIERlc3Rpbnkgbm9kZXMgLS0+CiAgPGNpcmNsZSBjeD0iNTUiIGN5PSI2NSIgcj0iNSIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIG9wYWNpdHk9IjAuOCIvPgogIDxjaXJjbGUgY3g9IjE0NSIgY3k9IjY1IiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CiAgPGNpcmNsZSBjeD0iMTAwIiBjeT0iMTQwIiByPSI1IiBmaWxsPSJ1cmwoI2dvbGRHcmFkKSIgb3BhY2l0eT0iMC44Ii8+CgogIDwhLS0gQ29ubmVjdGluZyBsaW5lcyAtLT4KICA8bGluZSB4MT0iNjAiIHkxPSI2NyIgeDI9IjkzIiB5Mj0iODIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgogIDxsaW5lIHgxPSIxNDAiIHkxPSI2NyIgeDI9IjEwNyIgeTI9IjgyIiBzdHJva2U9IiNkNGEwMTciIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjQiLz4KICA8bGluZSB4MT0iMTAwIiB5MT0iMTM1IiB4Mj0iMTAwIiB5Mj0iOTIiIHN0cm9rZT0iI2Q0YTAxNyIgc3Ryb2tlLXdpZHRoPSIxLjUiIG9wYWNpdHk9IjAuNCIvPgoKICA8IS0tIFRleHQgLS0+CiAgPHRleHQgeD0iMTAwIiB5PSIyMDAiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyOCIKICAgICAgICBmb250LXdlaWdodD0iNzAwIiBmaWxsPSIjMWUzYTVmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+Tk9STklDREI8L3RleHQ+CiAgPHRleHQgeD0iMTAwIiB5PSIyMjIiIGZvbnQtZmFtaWx5PSInSGVsdmV0aWNhIE5ldWUnLCBBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IgogICAgICAgIGZvbnQtd2VpZ2h0PSI0MDAiIGZpbGw9IiMxZTNhNWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxLjUiCiAgICAgICAgb3BhY2l0eT0iMC42Ij5USEUgR1JBUEggREFUQUJBU0UgVEhBVCBMRUFSTlM8L3RleHQ+Cjwvc3ZnPgo=)

**Actions and evidence links**

- [Inspiral App](https://inspiral.dev/inspiral-app/)
- [bounded AI agents](https://inspiral.dev/contentstudio/#questions)
- [Knowledge MCP](https://inspiral.dev/knowledge-mcp/#km-access-title)
- [What happens when work pauses? ↓](https://inspiral.dev/architecture/#review)

## 06 · Did work resume after review?

[View this section](https://inspiral.dev/architecture/#review)

**Copy, evidence and disclosures**

- Decision and recovery evidence
- SwiftData records acceptance. Check the same run’s Temporal history to see whether work resumed.
- Recovery evidence comes from a separate Meaning run.
- Compare the decision and run records
- This passage review is illustrative. A separate Meaning run shows interruption recovery.
- Decision details
- Reviewer
- Accepts the waiting passage.
- SwiftData
- Records “Accepted” after Swift checks the decision.
- Temporal
- Resumption unconfirmed. Check the run history.
- How recovery works
- Source Readiness can wait for review. Separately, Meaning can recover from an interruption using confirmed progress. An applied decision alone does not prove a resumed workflow.

**Existing media**

- [svg%3e](data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2018.1.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3csvg%20version='1.1'%20id='Layer_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20width='106.1px'%20height='106.1px'%20viewBox='-252%20343.9%20106.1%20106.1'%20enable-background='new%20-252%20343.9%20106.1%20106.1'%20xml:space='preserve'%3e%3cg%3e%3cpath%20fill='%23F05138'%20d='M-145.9,373.3c0-1.1,0-2.1,0-3.2c-0.1-2.3-0.2-4.7-0.6-7c-0.4-2.3-1.1-4.5-2.2-6.6c-1.1-2.1-2.4-4-4.1-5.6%20c-1.7-1.7-3.6-3-5.6-4.1c-2.1-1.1-4.3-1.8-6.6-2.2c-2.3-0.4-4.6-0.6-7-0.6c-1.1,0-2.1,0-3.2,0c-1.3,0-2.5,0-3.8,0h-28.1h-11.6%20c-1.3,0-2.5,0-3.8,0c-1.1,0-2.1,0-3.2,0c-0.6,0-1.2,0-1.7,0.1c-1.7,0.1-3.5,0.2-5.2,0.5c-1.7,0.3-3.4,0.8-5,1.4%20c-0.5,0.2-1.1,0.5-1.6,0.7c-1.6,0.8-3,1.8-4.4,2.9c-0.4,0.4-0.9,0.8-1.3,1.2c-1.7,1.7-3,3.6-4.1,5.6c-1.1,2.1-1.8,4.3-2.2,6.6%20c-0.4,2.3-0.5,4.6-0.6,7c0,1.1,0,2.1,0,3.2c0,1.3,0,2.5,0,3.8v17.3v22.4c0,1.3,0,2.5,0,3.8c0,1.1,0,2.1,0,3.2%20c0.1,2.3,0.2,4.7,0.6,7c0.4,2.3,1.1,4.5,2.2,6.6c1.1,2.1,2.4,4,4.1,5.6c1.7,1.7,3.6,3,5.6,4.1c2.1,1.1,4.3,1.8,6.6,2.2%20c2.3,0.4,4.6,0.6,7,0.6c1.1,0,2.1,0,3.2,0c1.3,0,2.5,0,3.8,0h39.7c1.3,0,2.5,0,3.8,0c1.1,0,2.1,0,3.2,0c2.3-0.1,4.7-0.2,7-0.6%20c2.3-0.4,4.5-1.1,6.6-2.2c2.1-1.1,4-2.4,5.6-4.1c1.7-1.7,3-3.6,4.1-5.6c1.1-2.1,1.8-4.3,2.2-6.6c0.4-2.3,0.6-4.6,0.6-7%20c0-1.1,0-2.1,0-3.2c0-1.3,0-2.5,0-3.8v-39.7C-145.9,375.8-145.9,374.6-145.9,373.3z'/%3e%3cpath%20fill='%23FFFFFF'%20d='M-168,409.4c0.1-0.4,0.2-0.8,0.3-1.2c4.4-17.5-6.3-38.3-24.5-49.2c8,10.8,11.5,23.9,8.4,35.3%20c-0.3,1-0.6,2-1,3c-0.4-0.3-0.9-0.6-1.6-0.9c0,0-18.1-11.2-37.7-30.9c-0.5-0.5,10.5,15.7,22.9,28.8c-5.9-3.3-22.2-15.2-32.6-24.6%20c1.3,2.1,2.8,4.2,4.4,6.1c8.6,11,19.9,24.5,33.4,34.9c-9.5,5.8-22.9,6.3-36.2,0c-3.3-1.5-6.4-3.4-9.3-5.5%20c5.6,9,14.3,16.8,24.9,21.4c12.6,5.4,25.2,5.1,34.5,0.1l0,0c0,0,0.1,0,0.1-0.1c0.4-0.2,0.8-0.5,1.2-0.7c4.5-2.3,13.3-4.6,18.1,4.6%20C-161.3,432.6-158.8,420.6-168,409.4C-168,409.4-168,409.4-168,409.4z'/%3e%3c/g%3e%3c/svg%3e)
- [svg%3e](data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2024.0.0,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3csvg%20version='1.1'%20id='Layer_3'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20viewBox='370%20370%20430%20430'%20style='enable-background:new%200%200%201200%201200;'%20xml:space='preserve'%3e%3cstyle%20type='text/css'%3e%20.st0{fill:%23141414;}%20%3c/style%3e%3cpath%20class='st0'%20d='M651.14,517.35C642.02,449.03,618.94,392,583.49,392s-58.53,57.03-67.65,125.35%20c-68.32,9.12-125.35,32.2-125.35,67.65s57.04,58.53,125.35,67.65c9.12,68.31,32.2,125.35,67.65,125.35s58.53-57.04,67.65-125.35%20c68.32-9.12,125.35-32.2,125.35-67.65S719.45,526.47,651.14,517.35z%20M513.61,632.75c-65.43-9.45-103.59-31.08-103.59-47.75%20s38.16-38.3,103.59-47.75c-1.44,15.75-2.19,31.83-2.19,47.75C511.42,600.92,512.17,617.01,513.61,632.75z%20M583.49,411.53%20c16.67,0,38.3,38.16,47.75,103.59c-15.74-1.44-31.83-2.19-47.75-2.19s-32.01,0.75-47.75,2.19%20C545.19,449.69,566.82,411.53,583.49,411.53z%20M653.37,632.75c-3.22,0.47-16.43,2.02-19.77,2.35c-0.33,3.35-1.89,16.55-2.35,19.77%20c-9.45,65.43-31.08,103.59-47.75,103.59s-38.3-38.16-47.75-103.59c-0.46-3.22-2.02-16.43-2.35-19.77%20c-1.52-15.51-2.44-32.17-2.44-50.1s0.92-34.59,2.44-50.11c15.51-1.52,32.17-2.44,50.1-2.44s34.59,0.92,50.1,2.44%20c3.35,0.33,16.55,1.89,19.77,2.35c65.43,9.45,103.6,31.09,103.6,47.75S718.8,623.3,653.37,632.75z'/%3e%3c/svg%3e)

**Actions and evidence links**

- [Inspect a cancelled run ↗](https://inspiral.dev/shared-operations#recovery)
- [What transfers to another enterprise? ↓](https://inspiral.dev/architecture/#adapt)

## 07 · Reuse the controls. Choose the technology.

[View this section](https://inspiral.dev/architecture/#adapt)

**Copy, evidence and disclosures**

- Transfer guidance and governance
- How the architecture carries over
- In Inspiral · The editor decides on wording.
- In Inspiral · NornicDB connects findings to passages.
- In Inspiral · ContentStudio routes drafts for checks and revision.
- In Inspiral · SwiftData stores local records. Temporal tracks execution.
- Which technology choices can vary?
- An enterprise chooses its models, storage, APIs and runtime. ShiftBy uses a native macOS application, SwiftData, Temporal, NornicDB and scoped model access.

**Actions and evidence links**

- [Inside Inspiral ↗](https://inspiral.dev/inside-inspiral)
- [Governance by Design & Standards ↗](https://inspiral.dev/governance)
- [Trace the draft ↓](https://inspiral.dev/architecture/#evidence)

## 08 · See how evidence changes a claim.

[View this section](https://inspiral.dev/architecture/#evidence)

**Copy, evidence and disclosures**

- Separate evidence examples
- Quality and editorial work
- See qualification checks · Explore editorial work

**Actions and evidence links**

- [Finding Read the supporting passage ↗](https://inspiral.dev/organizational-memory#retained-work)
- [Decision Check its effect ↗](https://inspiral.dev/human-ai-accountability#vp-07)
- [Run Inspect execution ↗](https://inspiral.dev/shared-operations#run-record)
- [See qualification checks](https://inspiral.dev/quality-control#path-qualification)
- [Explore editorial work](https://inspiral.dev/contentstudio)

## FAQ · Common questions

[View this section](https://inspiral.dev/architecture/)

**Supporting headings**

- Does every step stay on device?
- Who decides what becomes qualified knowledge?
- What does each system retain?
- What happens when work needs review?
- What can ChatGPT read through MCP?

**Copy, evidence and disclosures**

- No. Apple Foundation Models assess and embed on device. Authorized OpenAI tasks can receive passage text, meaning statements or path evidence needed for their work. Inspiral checks the approved destination and evidence scope before a request.
- OpenAI assists with developing and assessing meanings and connections. Inspiral applies its definitions, checks, purpose and evidence rules to determine what can proceed. Qualification does not prove a source is true or replace an applicable human decision.
- NornicDB holds source-linked knowledge for search and traversal. SwiftData keeps the local operational record, including run and review state. Temporal tracks workflow progress so interrupted work can resume.
- A required passage decision pauses the affected Source Readiness work until a person accepts or rejects it. Meaning and relationship concerns can reach the Inbox while other work continues. A flagged Meaning cannot enter Knowledge Discovery.
- In the internal integration, Python MCP uses the scoped Knowledge read API to search qualified paths and inspect their relationships and source passages. ChatGPT can cite what it uses. This integration is for internal use, and its answers still need human judgment.

## Reading and interaction requirements

Keep the existing mobile-first order, media and evidence boundaries. At 200% text, allow wrapping and vertical growth; avoid fixed-height text containers. Keep screenshot enlargement, pan and zoom controls keyboard accessible where present. The headline supplies the first-glance signal; evidence details remain available without crowding the introduction.
