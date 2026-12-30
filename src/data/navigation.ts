export interface NavigationGroup {
  id: string;
  label: string;
  sections: {
    heading?: string;
    links: { label: string; href: string; child?: boolean; badge?: string }[];
  }[];
}

export const navigation: NavigationGroup[] = [
  {
    id: 'product', label: 'Product',
    sections: [
      { heading: 'Develop knowledge', links: [
        { label: 'Inside Inspiral', href: '/inside-inspiral' },
        { label: 'Meaning', href: '/meaning' },
        { label: 'Knowledge Discovery', href: '/knowledge-discovery' },
        { label: 'Organizational Memory', href: '/organizational-memory' },
      ] },
      { heading: 'Apps & AI agents', links: [
        { label: 'Inspiral App (macOS)', href: '/inspiral-app' },
        { label: 'ContentStudio', href: '/contentstudio' },
        { label: 'Bounded AI agents', href: '/contentstudio/#questions', child: true },
        { label: 'Knowledge MCP', href: '/knowledge-mcp', badge: 'Internal use' },
      ] },
    ],
  },
  {
    id: 'use-cases', label: 'Use Cases',
    sections: [{ links: [
      { label: 'ShiftBy', href: '/use-cases/shiftby' },
      { label: 'Legal & Policy', href: '/use-cases/legal-policy' },
      { label: 'Research & Development', href: '/use-cases/research-development' },
      { label: 'Supply Chain', href: '/use-cases/supply-chain' },
      { label: 'Cybersecurity', href: '/use-cases/cybersecurity' },
      { label: 'HR Policy', href: '/use-cases/hr-policy' },
      { label: 'All use cases', href: '/use-cases' },
    ] }],
  },
  {
    id: 'governance', label: 'Governance',
    sections: [
      { heading: 'Principles & accountability', links: [
        { label: 'Governance by Design', href: '/governance' },
        // Temporary destination until the dedicated Bounded AI page is available.
        { label: 'Bounded AI', href: '/governance#bounded-ai' },
        { label: 'Human–AI Accountability', href: '/human-ai-accountability' },
      ] },
      { heading: 'Controls & operations', links: [
        { label: 'Quality & Control', href: '/quality-control' },
        { label: 'Shared Operations', href: '/shared-operations' },
        { label: 'Reference Architecture', href: '/architecture' },
      ] },
    ],
  },
  {
    id: 'resources', label: 'Resources',
    sections: [{ links: [
      { label: 'Inspiral Overview', href: '/overview' },
      { label: 'Product Videos', href: '/product-videos' },
      { label: 'Roadmap', href: '/roadmap' },
    ] }],
  },
];
