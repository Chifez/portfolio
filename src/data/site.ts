export interface IndexEntry {
  year: string
  name: string
  what: string
  statusBadge: string
  isLive: boolean
  image: string
  slug: string
}

export interface MethodRule {
  code: string
  title: string
  body: string
}

export const SITE = {
  name: 'Emmanuel Nwosu',
  shortMark: 'E.N. — 6.52°N',
  role: 'Software engineer',
  location: 'Lagos, Nigeria',
  email: 'nwosuifeanyiemmanuel01@gmail.com',
  phone: '+2349070712068',
  github: 'https://github.com/Chifez',
  linkedin: 'https://www.linkedin.com/in/nwosuifeanyiemmanuel',
  twitter: 'https://twitter.com/chifez4u',
  resume: '/resume.pdf',
  copyright: '© 2026',
} as const

export const INDEX_ENTRIES: IndexEntry[] = [
  {
    year: '2026',
    name: 'MotionSlides',
    what: 'Agentic presentation studio + remote MCP server',
    statusBadge: 'Live',
    isLive: true,
    image: '/assets/motionslides-landing.jpg',
    slug: 'motionslides',
  },
  {
    year: '2025—26',
    name: 'MeetLite',
    what: 'Edge video, private assistant, a benchmark I withdrew',
    statusBadge: 'In development',
    isLive: false,
    image: '/assets/meetlite-live.jpg',
    slug: 'meetlite',
  },
  {
    year: '2026',
    name: 'PulseRide',
    what: 'Ride-hailing dispatch, Redis GEO, negotiated quotes',
    statusBadge: 'In development',
    isLive: false,
    image: '/assets/pulseride-hero.jpg',
    slug: 'pulseride',
  },
  {
    year: '2026',
    name: 'TaxBracket AI',
    what: 'Spatial PDF/OCR parsing, SHA-256 dedup, zero-AI tax kernel',
    statusBadge: 'Deployment paused',
    isLive: false,
    image: '/assets/taxbracket-ui.png',
    slug: 'taxbracket',
  },
]

export const METHOD_RULES: MethodRule[] = [
  {
    code: 'R.01',
    title: 'No number without the harness that made it.',
    body: 'A p95 is only as honest as what the load test counted. I read the harness before I quote the result.',
  },
  {
    code: 'R.02',
    title: 'Never let a model do arithmetic, access control or geometry.',
    body: 'It turns fuzzy intent into typed structure. Code I can audit does the rest.',
  },
  {
    code: 'R.03',
    title: 'Retry what you can name. Fail on what you can’t.',
    body: 'Blanket retries turn one bug into a quiet outage. Bounded, allowlisted, logged.',
  },
  {
    code: 'R.04',
    title: 'Fail closed. Verify open.',
    body: 'Missing consent, stale heartbeat, bad citation — the default answer is no, and the evidence is visible.',
  },
  {
    code: 'R.05',
    title: 'Expand, migrate, verify, contract.',
    body: 'Every cutover stays reversible until telemetry says it’s safe — shadow, canary, then delete.',
  },
]

export const OFF_THE_CLOCK = [
  { label: 'Playing', text: 'Chess. Same pleasure as architecture: sit with a position until the move stops being a guess.' },
  { label: 'Listening', text: 'Burna Boy and Drake, mostly.' },
  { label: 'Watching', text: 'Silicon Valley — the only show that gets arguing about architecture right.' },
  { label: 'Learning', text: 'Go, by hand, no agent. A compiler first, then a small container runtime.' },
] as const
