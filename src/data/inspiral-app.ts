// Frames are fractions of the original capture, with optional minimum reading width.
export type Frame = [x: number, y: number, width: number, height: number, minWidth?: number]
export type View = {
  label: string
  image: [src: string, width: number, height: number]
  frames: Frame[]
  previewHeight?: number
  caption?: string
  transcript?: [label: string, text: string]
}
type Scene = {
  id: string
  label: string
  heading: string
  emphasis: string
  body: string
  next: string
  views: View[]
}

const workspace: View['image'] = ['/inspiral-app-assets/workspace.webp', 3426, 1952]
const search: View['image'] = ['/inspiral-app-assets/knowledge-search.webp', 3438, 1970]
const network: Frame = [.204, .21, .706, .765]
const relationship: Frame = [.318, .28, .38, .07]

export const results = [
  "Applying Bounded AI to specialized tasks and agents according to discretion and control, rather than specialization",
  "Bounded AI's responsibility-specific input and context boundaries",
  "Bounded AI’s boundary-setting capability and conditional contribution within enterprise responsibilities",
  "Bounded AI’s explicit-boundary capability and its reasoning-and-execution drift remit",
  "Bounded AI’s defining capability: reducing reasoning and execution drift through explicit boundaries",
  "How Bounded AI addresses enterprise-context insufficiency within assigned AI responsibilities",
  "Bounded AI’s intended support for refining reusable reasoning guidance while preserving agreed responsibility and interfaces",
  "Bounded AI’s resource-use boundaries: proportionality assessment and expected resource planning across tasks, agents and workflows.",
  "Bounded AI's scope for preparing permitted context and governing its use",
  "Bounded AI's resource-planning scope: assessing proportionality and supporting capacity and spending decisions",
];

const firstResult: View['transcript'] = ['Read the first result title', results[0]]
// Shiftby.sg · Bounded AI · APPLIES_UNDER · evidence E2
export const clusterID = '8D6D21F5-F2EA-4C8F-A575-F5AAD9B59EA8'
const condition = 'Specialization does not determine autonomy: a specialized agent may choose subsequent actions within its assigned bounds, while a specialized task may return its result to a controlled workflow.'
export const passage = 'Specialized tasks and agents apply domain- or responsibility-specific knowledge and reasoning methods. ' + condition + ' Neither specialization nor multiple agents removes the need for explicit boundaries and validation.'

export const scenes: Scene[] = [
  {
    id: 'workspace', label: 'Inspiral App for macOS',
    heading: 'Develop and use', emphasis: 'business knowledge.',
    body: 'Build knowledge from documents. Search it and check the evidence.',
    next: 'Explore the app',
    views: [{
      label: 'Inspiral for macOS with the sidebar and knowledge network',
      image: workspace, frames: [[0, 0, 1, 1]],
    }],
  },
  {
    id: 'meaning', label: 'Develop knowledge',
    heading: 'From documents', emphasis: 'to clusters.',
    body: 'Review business meanings against source passages. See how Inspiral investigates connections before forming knowledge clusters.',
    next: 'Explore the clusters',
    views: [
      {
        label: 'Meaning', image: ['/meaning-story/inventory.webp', 1920, 1492],
        frames: [[.52, .34, .47, .34]], caption: 'Bounded AI · Passage 1',
      },
      {
        label: 'Discovery', image: ['/knowledge-discovery-v3/workflow.webp', 910, 1196],
        frames: [[0, .46, 1, .54]], caption: 'Separate example · Organizational Memory discovery run',
      },
      { label: 'Clusters', image: workspace, frames: [network], caption: 'Clusters grouped by capability' },
    ],
  },
  {
    id: 'discovery', label: 'Explore knowledge',
    heading: 'Explore your', emphasis: 'business knowledge.',
    body: 'Explore knowledge clusters retained in Organizational Memory.',
    next: 'Search for Bounded AI',
    views: [
      { label: 'Bounded AI', image: workspace, frames: [[.69, .21, .222, .389]] },
      { label: 'Organizational Memory', image: workspace, frames: [[.204, .21, .222, .389]] },
      { label: 'Human AI Accountability', image: workspace, frames: [[.459, .659, .198, .316]] },
      { label: 'All', image: workspace, frames: [network] },
    ],
  },
  {
    id: 'explorer', label: 'Knowledge Explorer',
    heading: 'Search in', emphasis: 'your own words.',
    body: 'Find knowledge clusters relevant to your question.',
    next: 'Inspect the first match',
    views: [
      {
        label: 'Search', image: search,
        frames: [[.152, .067, .373, .174], [.16, .247, .505, .09, 850]],
        caption: 'Result summary · How much control does a specialized AI agent have?',
        transcript: firstResult,
      },
      {
        label: 'Ranked matches', image: search, frames: [[.16, .245, .538, .58, 850]],
        caption: 'Ranked results for Bounded AI',
      },
    ],
  },
  {
    id: 'inspection', label: 'Inspect knowledge',
    heading: 'Check what', emphasis: 'the evidence supports.',
    body: 'A specialized AI agent may choose its next action within assigned limits.',
    next: 'See how people review findings',
    views: [
      {
        label: 'Condition', image: ['/inspiral-app-assets/bounded-cluster.webp', 2950, 1964],
        frames: [relationship, [.043, .357, .83, .108, 1390]],
        caption: 'Bounded AI · Passage 3', transcript: ['Read the condition', condition],
      },
      {
        label: 'Capability', image: ['/inspiral-app-assets/bounded-capability.webp', 2938, 1974],
        frames: [relationship, [.043, .357, .925, .124, 1390]],
        caption: 'Bounded AI · Capability selected',
        transcript: ['Read the capability', 'Bounded AI is the organizational capability to reduce drift in AI tasks, AI agents and coordinated workflows by establishing and maintaining explicit boundaries for their inputs, reasoning responsibilities, execution flow, outputs and resource use.'],
      },
    ],
  },
  {
    id: 'attention', label: 'Human oversight',
    heading: 'Review', emphasis: 'flagged meanings.',
    body: 'Compare a meaning with its source and record your decision.',
    next: 'Explore Shared Operations',
    views: [
      {
        label: 'Human review', image: ['/meaning-story/human-review.webp', 1470, 1522],
        frames: [[0, 0, .71, .20], [0, .662, .40, .331]],
        previewHeight: 280,
        caption: 'Separate example · Privacy management · Decision pending',
      },
      {
        label: 'Inbox', image: ['/shared-operations-assets/inbox-finding.webp', 538, 100],
        frames: [[0, 0, 1, 1]], caption: 'A meaning flagged for review',
      },
      { label: 'Operations', image: search, frames: [[.003, .38, .138, .155]], caption: 'Runs, Performance and AI FinOps' },
    ],
  },
]
