export interface ReelMetric {
  prefix?: string
  value: number
  decimals?: number
  label: string
}

export interface DecisionRecord {
  id: string
  title: string
  context: string
  accepted: { name: string; reason: string }
  rejected: { name: string; reason: string }
  cost: string
  revisit?: string
}

export interface IncidentStory {
  title: string
  tag: string
  body: string
}

export interface ProjectCaseStudy {
  slug: string
  indexLabel: string
  featured: boolean
  title: string
  displayTitle?: string
  tags: string
  year: string
  role: string
  stack: string
  status: string
  repoUrl?: string
  repoLabel?: string
  liveUrl?: string
  media: {
    type: 'image' | 'video' | 'map'
    src: string
    poster?: string
    alt: string
  }
  reel: {
    caseNumber: string
    wallHeadline: string
    wallBody: string
    rejectedA: string
    rejectedB: string
    acceptedPrefix: string
    acceptedHighlight: string
    acceptedSuffix: string
    cost: string
    metrics: ReelMetric[]
  }
  deepDive: {
    subtitle: string
    pullQuote: string
    why: string[]
    constraints: { label: string; detail: string }[]
    architectureSteps: { step: string; title: string; detail: string }[]
    adrs: DecisionRecord[]
    incidents: IncidentStory[]
    measured: { figure: string; detail: string }[]
    openTargets: string[]
    attributionNote?: string
  }
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'meetlite',
    indexLabel: '01 / 04',
    featured: true,
    title: 'MeetLite',
    tags: 'Real-time · Edge · Private AI',
    year: '2025 — 2026',
    role: 'Lead engineer · solo',
    stack: 'TypeScript, Cloudflare Realtime SFU, Durable Objects, PostgreSQL, Mediasoup fallback',
    status: 'Active monorepo · 329 commits',
    repoUrl: 'https://github.com/Chifez/meetlite',
    repoLabel: 'github.com/Chifez/meetlite',
    liveUrl: 'https://meetlite.app',
    media: {
      type: 'image',
      src: '/assets/meetlite-backdrop.jpg',
      alt: 'Matte-black edge relay node with broadcast cables and fiber filaments',
    },
    reel: {
      caseNumber: 'Case file 01',
      wallHeadline: 'My own benchmark was lying to me.',
      wallBody:
        'k6 reported 2,800 sockets a second. Then I read what it counted: HTTP 101 upgrades on the wrong path, shared identities, rate-limit bypasses, one run. A connection isn’t a participant.',
      rejectedA: 'Ship the numbers — they looked great in a deck',
      rejectedB: 'Loosen thresholds until the suite goes green',
      acceptedPrefix: 'Stamp it ',
      acceptedHighlight: 'INVALIDATED',
      acceptedSuffix: '. Rebuild: real Ed25519 admission, isolated identities, wait for the joined ack',
      cost: 'No defensible capacity figure today. I’d rather publish that than a fiction.',
      metrics: [
        { value: 20.05, decimals: 2, label: 'ms join p95 — protocol check, not capacity' },
        { value: 310, label: 'backend tests across 86 suites' },
        { prefix: '$', value: 0.133, decimals: 3, label: 'per hour vs a $0.15 cost ceiling' },
      ],
    },
    deepDive: {
      subtitle:
        'Multi-tenant video conferencing on Cloudflare Realtime SFU with Durable Object coordination, zoned RFC 5545 recurrence, and an ephemeral, citation-verified meeting assistant.',
      pullQuote: 'Fail closed. Verify open.',
      why: [
        'Early conferencing prototypes collapse under participant fan-out, burn money on inter-region egress, and bolt on AI summaries by uploading raw audio to third-party servers that retain confidential calls.',
        'Adding a meeting bot makes it worse: an uninvited participant on the roster, duplicate browser uploads, and transcripts stored beside shared chat. I wanted media scaled on anycast edge infrastructure and an assistant that is private by construction.',
      ],
      constraints: [
        { label: 'Honest telemetry', detail: 'Every benchmark must authenticate real capabilities and wait for protocol acknowledgement — never count bare socket upgrades.' },
        { label: 'Privacy', detail: 'Two-gate consent (default off), zero MeetLite retention on private Q&A (browser memory only), and fail-closed on stale >15s heartbeats.' },
        { label: 'Timezones', detail: 'Recurring calls must preserve wall-clock intent across DST shifts, not drift by an hour when clocks spring forward.' },
      ],
      architectureSteps: [
        { step: '01', title: 'Attendee browser', detail: 'Requests short-lived Ed25519 capability tokens from control plane; holds ephemeral private assistant history strictly in memory.' },
        { step: '02', title: 'Edge Room Coordinator (Durable Object)', detail: 'Verifies Ed25519 tokens locally with zero DB calls; manages room presence, CRDT snapshot compaction, and spend alarms.' },
        { step: '03', title: 'Cloudflare Realtime SFU', detail: 'Routes WebRTC media over anycast without egress fees (with Mediasoup kept behind VITE_MEDIA_ENGINE as an on-prem fallback).' },
        { step: '04', title: 'Single-egress transcription lane', detail: 'Pulls audio server-side directly from SFU tracks using {participantId, publicationId} for attribution without diarization; promotes >8s turns from Whisper microbatches to Deepgram Nova-3.' },
        { step: '05', title: 'CitationVerifier → Private SSE', detail: 'Streams answers exclusively to the requesting participant. Any claim without grounded transcript segments fails closed with INSUFFICIENT_EVIDENCE.' },
      ],
      adrs: [
        {
          id: 'ADR-01',
          title: 'Cloudflare Realtime SFU + Durable Objects',
          context: 'Where do media routing and single-room coordination live?',
          accepted: {
            name: 'Cloudflare Realtime SFU & Durable Objects',
            reason: 'Anycast media with zero egress fees and single-actor room consistency; Mediasoup stays available behind a feature flag.',
          },
          rejected: {
            name: 'Self-hosted Mediasoup fleet on AWS',
            reason: 'Stateful VM fleets, TURN topology maintenance, manual autoscaling, and punishing inter-region egress bills.',
          },
          cost: 'Custom signalling negotiation adapters, DO SQLite write-amplification discipline, and strict spend alarms.',
        },
        {
          id: 'ADR-02',
          title: 'Zoned RFC 5545 RRULE recurrence engine',
          context: 'How should recurring meetings survive DST transitions and edit scopes?',
          accepted: {
            name: 'Zoned RRULE + rolling materialization + transactional outbox',
            reason: 'Preserves wall-clock intent (09:00 America/New_York stays 09:00 across March DST) with this/following/series edit scopes.',
          },
          rejected: {
            name: 'Store UTC timestamps + date-fns UI preview',
            reason: 'UTC shifts wall-clock hours on DST, and date-fns addMonths disagreed with RFC BYMONTHDAY=31 (Jan 31→Feb 28→Mar 28 vs Jan 31→Mar 31).',
          },
          cost: 'Staged shadow comparison, canary cohorts, and contraction rollout (MLTR-00..09).',
        },
        {
          id: 'ADR-03',
          title: 'Single-egress SFU audio + two-tier ASR',
          context: 'How does live audio reach transcription without punishing attendees?',
          accepted: {
            name: 'Server-side SFU media adapter',
            reason: 'Zero duplicate client upload bandwidth and exact speaker attribution from SFU track metadata without flaky diarization.',
          },
          rejected: {
            name: 'Browser chunk recording & upload',
            reason: 'Doubles upstream bandwidth, drains mobile batteries, and loses clean per-speaker isolation.',
          },
          cost: 'Owning server-side audio lanes, per-track VAD, and Whisper→Deepgram promotion thresholds.',
        },
        {
          id: 'ADR-04',
          title: 'Ephemeral private sessions & fail-closed citations',
          context: 'How do we prevent private participant questions from leaking or hallucinating?',
          accepted: {
            name: 'In-memory private SSE + CitationVerifier',
            reason: 'Zero MeetLite storage for private Q&A; ungrounded answers return INSUFFICIENT_EVIDENCE instead of guessing.',
          },
          rejected: {
            name: 'Shared chatbot table beside meeting chat',
            reason: 'Exposes private queries to hosts and workspace admins, creating compliance liability.',
          },
          cost: 'Occasionally rejects borderline answers when a spoken turn splits across VAD boundaries.',
        },
      ],
      incidents: [
        {
          tag: 'Audit · Self-Invalidated',
          title: 'Withdrawing my own 2,800 ws/s benchmark',
          body: 'docs/performance/capacity-measurement-report.md is stamped INVALIDATED. The first k6 coordinator script hit the wrong WebSocket route, shared identities, bypassed rate limits, and counted HTTP 101 upgrades without waiting for capability admission or a joined ack. I rebuilt the harness against /rooms/:roomId/websocket with isolated VU credentials and recorded the verdict plainly: protocol validation passes (52/52 admitted, 20.05 ms join p95 at 2 VUs), and there is no defensible CCU figure yet.',
        },
        {
          tag: 'Bug · Port Exhaustion',
          title: 'Mediasoup transport leak on disconnect vs disconnecting',
          body: 'Cleanup ran on Socket.IO’s disconnect event instead of disconnecting — after room memberships had already been cleared. Transports leaked silently until all 101 local RTC ports were exhausted. Fixed the hook timing and added a lifecycle regression test.',
        },
        {
          tag: 'Bug · Calendar Drift',
          title: 'Three recurrence failures at once',
          body: 'A weekly 09:00 America/New_York series expanded to 09:00, 10:00, 10:00 across March DST; a query looked for recurrenceId instead of parentRecurrenceId; and DTSTART expanded twice, duplicating the first occurrence. Replacing the ad-hoc loop with a single zoned RRULE engine and idempotent materialization eliminated all three.',
        },
      ],
      measured: [
        { figure: '310', detail: 'backend unit & contract tests across 86 suites' },
        { figure: '20.05 ms', detail: 'corrected coordinator join p95 (52/52 admitted, protocol validation)' },
        { figure: '1,000', detail: 'concurrent DB queries through a 5-connection pool with zero leaks' },
        { figure: '$0.133/hr', detail: 'measured cost guardrail against a $0.15/hr ceiling' },
      ],
      openTargets: [
        'Run real multi-VU capacity benchmarks before claiming any CCU figure (earlier 216 req/s, 2,800 ws/s, and 50-transport figures remain explicitly invalidated).',
        'Resolve failing unit test flagged in the root verification report before cutting production release.',
        'Automate Ed25519 JWKS rotation through Cloudflare KV for zero-restart key swaps.',
      ],
    },
  },
  {
    slug: 'motionslides',
    indexLabel: '02 / 04',
    featured: true,
    title: 'MotionSlides',
    tags: 'Canvas · Motion · Agents · MCP',
    year: '2026',
    role: 'Creator · solo · live',
    stack: 'TanStack Start, Cloudflare Workers, Drizzle, PostgreSQL, ELK, Puppeteer + FFmpeg',
    status: 'Live at motionslides.app · 335 commits',
    repoUrl: 'https://github.com/Chifez/motion-slides',
    repoLabel: 'github.com/Chifez/motion-slides',
    liveUrl: 'https://motionslides.app',
    media: {
      type: 'video',
      src: '/assets/motionslides.mp4',
      poster: '/assets/motionslides-og.png',
      alt: 'MotionSlides launch video showing interactive diagrams and Magic Move transitions',
    },
    reel: {
      caseNumber: 'Case file 02',
      wallHeadline: 'It looked like one outage. It was four bugs.',
      wallBody:
        '“Sync failed (Offline)” was really schema drift. Under it: OAuth state, an MCP 401 missing invalid_token so Claude never refreshed, and a retry helper that never looked inside error.cause.',
      rejectedA: 'Wrap every DB call in a blanket retry',
      rejectedB: 'Close the ticket after the first fix',
      acceptedPrefix: 'One bounded retry for ',
      acceptedHighlight: 'named',
      acceptedSuffix: ' transient codes, SQL scrubbed from agent errors, an incident doc with confidence labels',
      cost: 'It came back two days later. Postgres.js has four ways to say “connection gone”. Allowlists need upkeep.',
      metrics: [
        { value: 240, label: 'web tests across 49 files' },
        { value: 75, label: '/100 Magic Move identity threshold' },
        { value: 1887, label: 'diagram icons, RAG-resolved' },
      ],
    },
    deepDive: {
      subtitle:
        'An agentic presentation studio combining Keynote-style Magic Move transitions, ELK-routed architecture diagrams, a vision-critic repair loop, and a remote MCP server.',
      pullQuote: 'The model proposes. The system decides what ships.',
      why: [
        'Engineers bounce between three tools to explain a system: Figma for canvas layout, Keynote for Magic Move choreography, and Eraser for architecture diagrams. AI slide decks just emit static bullet cards.',
        'The real engineering problem is keeping agents from embarrassing the presenter. Language models cannot do plane geometry reliably, so every coordinate, contrast ratio, and connector port has to be owned by deterministic code.',
      ],
      constraints: [
        { label: 'Geometry', detail: 'Every generated diagram must fit 1280×720 inside the [80,80]..[1200,640] safe zone via S = min(1, 1120/W, 560/H).' },
        { label: 'MCP safety', detail: 'External agents (Claude, custom scripts) never touch raw DB or canvas APIs — every call passes the same Zod schemas and pure tool engine.' },
        { label: 'Workers runtime', detail: 'No module-global database clients or layout engines that escape Cloudflare Workers request boundaries.' },
      ],
      architectureSteps: [
        { step: '01', title: 'Prompt or MCP tool call', detail: 'Validated against shared Zod schemas (3 orchestration tools + built-in Copilot tools) with revision checks and propose-vs-write scoping.' },
        { step: '02', title: 'Semantic entities (LLM)', detail: 'Model proposes nodes, groups, edges, and copy — never raw x/y pixel coordinates. Specs capped at 8 KB per slide.' },
        { step: '03', title: 'Lazy per-request ELK + 16:9 normaliser', detail: 'Computes layered tiers inside the Workers request context, translates container-relative edge coordinates to absolute origins, and scales into safe margins.' },
        { step: '04', title: 'Glyph metrics + vision critic (≤2 repair passes)', detail: 'Measures real glyph widths (<1ms) and critiques rendered output; proposed repairs only commit after recompiling and verifying copy, metrics, and edges.' },
        { step: '05', title: 'Typed scene graph → FLIP & export', detail: 'Magic Move matches elements across slides via a weighted 100-point heuristic (≥75 threshold, type mismatch = 0). Export advances a VirtualClock into FFmpeg.' },
      ],
      adrs: [
        {
          id: 'ADR-01',
          title: 'Typed scene graph with immutable IDs',
          context: 'How should slides be represented so both humans and agents can safely mutate them?',
          accepted: {
            name: 'Serialisable scene tree + pure applyAgentTool engine',
            reason: 'Enables clean diffs, undo/redo, exploratory branches, and identical validation for Copilot and remote MCP clients.',
          },
          rejected: {
            name: 'Direct canvas object mutation',
            reason: 'Couples editor state to rendering and makes agent rollbacks brittle.',
          },
          cost: 'Owning coordinate normalisers, port bindings, and bounding-box geometry.',
        },
        {
          id: 'ADR-02',
          title: 'Lazy per-request ELK layout on Cloudflare Workers',
          context: 'How do we lay out compound architecture diagrams without overlaps?',
          accepted: {
            name: 'Per-request ELK instance + registry check + 16:9 normaliser',
            reason: 'Handles nested containers and edge routing reliably inside Workers request contexts after migrating off Dagre.',
          },
          rejected: {
            name: 'LLM coordinates or module-scope ELK init',
            reason: 'LLMs overlap boxes, and module-scope ELK broke on Workers with “Layout algorithm layered not found”.',
          },
          cost: 'Translating ELK’s container-relative edge coordinates back to absolute canvas origins.',
        },
        {
          id: 'ADR-03',
          title: 'Weighted Magic Move identity heuristic (≥75/100)',
          context: 'How should elements morph seamlessly across adjacent slides?',
          accepted: {
            name: 'Composite score: label (50 exact / Levenshtein×35) + shape (10) + icon (20) + proximity (20)',
            reason: 'Predictable spring-physics morphing without false-positive cross-type jumps (type mismatches score 0).',
          },
          rejected: {
            name: 'Simple cross-fades or loose fuzzy matching',
            reason: 'Cross-fades break spatial narrative; loose matching morphs unrelated shapes across the canvas.',
          },
          cost: 'Strict type parity required for identity continuity.',
        },
        {
          id: 'ADR-04',
          title: 'Bounded transient retries & sanitized MCP errors',
          context: 'How should database disconnects behave under Workers and remote MCP calls?',
          accepted: {
            name: 'Single retry on allowlisted transient codes inside error.cause',
            reason: 'Recovers cleanly from idle socket drops without hiding bugs or leaking raw SQL parameters to external agents.',
          },
          rejected: {
            name: 'Blanket retry wrapper',
            reason: 'Masks schema drift and non-idempotent failures while amplifying load.',
          },
          cost: 'Allowlist must track every driver code (CONNECTION_CLOSED, CONNECTION_ENDED, CONNECTION_DESTROYED, CONNECT_TIMEOUT).',
        },
      ],
      incidents: [
        {
          tag: 'Incident · 2026-11-29',
          title: 'Four bugs hiding behind “Sync failed (Offline)”',
          body: 'What looked like a single connectivity bug peeled back into four separate defects: PostgreSQL 42703 schema drift surfaced as an offline banner; Google OAuth state failed across origins until moved to encrypted cookies; MCP 401 responses omitted error="invalid_token" so Claude never triggered refresh; and Drizzle wrapped Postgres socket errors inside error.cause where the retry helper never checked. Raw SQL also leaked to MCP clients and was replaced with sanitized request-ID errors.',
        },
        {
          tag: 'Bug · Workers Runtime',
          title: 'ELK “layered” not found & relative edge coordinates',
          body: 'Initialising ELK and Postgres clients at module scope caused every generateDiagram call on Cloudflare Workers to fail outside the active request context. Moving both to lazy per-request initialisation fixed the crash, then revealed a second bug: ELK emits edges relative to parent containers, requiring absolute origin translation.',
        },
        {
          tag: 'Honesty Note · Export',
          title: 'VirtualClock after switching away from beginFrame',
          body: 'VirtualClock.injected.ts freezes performance.now, Date.now, rAF, and timers, advancing strictly on tick(). Originally that invariant relied on HeadlessExperimental.beginFrame. Commit 78a425f switched to Page.captureScreenshot for modern Chromium, so zero-dropped-frame export needs a fresh verification pass before claiming it as measured.',
        },
      ],
      measured: [
        { figure: '240', detail: 'web tests passing across 49 test files' },
        { figure: '1,887', detail: 'AWS, GCP, and Kubernetes SVG icons resolved via RAG' },
        { figure: '< 1 ms', detail: 'glyph-metric width measurement replacing character guesses' },
        { figure: '75 / 100', detail: 'Magic Move identity score threshold (type mismatch = 0)' },
      ],
      openTargets: [
        'Run the 30-prompt held-out design parity benchmark (parity release gate is not yet met).',
        'Promote the MCP quality audit from advisory reporting on batch calls to a mandatory post-mutation gate on all writes.',
        'Re-profile 1080p60 export determinism under Page.captureScreenshot.',
      ],
    },
  },
  {
    slug: 'pulseride',
    indexLabel: '03 / 04',
    featured: true,
    title: 'PulseRide',
    tags: 'Dispatch · Geo · Lagos',
    year: '2026',
    role: 'Solo · mobile + backend + ops',
    stack: 'Expo React Native, Hono, Socket.IO + Redis Adapter, Prisma, PostgreSQL 16, Redis 7 GEO',
    status: 'Phases 1–7 built · undeployed',
    media: {
      type: 'map',
      src: '/assets/pulseride-map.jpg',
      alt: 'Dark corridor map of Lagos lagoon and Third Mainland Bridge',
    },
    reel: {
      caseNumber: 'Case file 03',
      wallHeadline: 'Two riders. One driver. Same millisecond.',
      wallBody:
        'Lagos fares get negotiated, so drivers broadcast competing quotes — which means many accepts racing for the same car.',
      rejectedA: 'One sequential 15-second offer — wrong for how Lagos haggles',
      rejectedB: 'Postgres row locks on the hot path',
      acceptedPrefix: 'SET NX EX 20 + Lua compare-and-delete so ',
      acceptedHighlight: 'only the owner',
      acceptedSuffix: ' frees a driver; one transaction supersedes the losers',
      cost: 'One Redis error path still fails open, and none of it has met real load. Both are written down.',
      metrics: [
        { prefix: '2→5→', value: 10, label: 'km search rings, stop at 3 candidates' },
        { value: 60, label: 's heartbeat TTL beside the GEO set' },
        { value: 55, label: 'm/s jump rejected as GPS spoofing' },
      ],
    },
    deepDive: {
      subtitle:
        'A full-stack Lagos ride-hailing platform (Expo mobile app, Hono + Socket.IO modular monolith, and 9-module Leaflet ops console) designed around negotiated fares and strict dispatch locking.',
      pullQuote: 'Redis takes the race. Postgres keeps the truth.',
      why: [
        'Standard Western ride-hailing assumes fixed prices and sequential single-driver offers. In Lagos, fares are negotiated across traffic corridors — meaning multiple drivers quote simultaneously, and concurrent rider accepts can double-book the same car.',
        'I built all four surfaces (Rider/Driver app, backend, admin ops tower, and landing page) to explore real-time geo indexing, atomic quote acceptance, and Lagos-specific pricing.',
      ],
      constraints: [
        { label: 'No double-booking', detail: 'Accepting a driver quote must atomically lock both the trip and the driver, supersede competing quotes, and notify losing drivers immediately.' },
        { label: 'Stale drivers', detail: 'Redis GEO members cannot carry individual TTLs — offline drivers must never stay matchable.' },
        { label: 'Honest status', detail: 'Built through Phase 7 hardening (Paystack idempotent webhooks, R2 SigV4, CI, Dockerfile), but never deployed and never load-tested under real concurrency.' },
      ],
      architectureSteps: [
        { step: '01', title: 'High-frequency GPS ingestion', detail: 'Driver pings every 3–5s pass an anti-spoofing guard (rejects >300 m jumps implying >55 m/s) and batch-write to Redis GEO + 60s heartbeat keys.' },
        { step: '02', title: 'Widening ring search + forward dispatch', detail: 'GEOSEARCH expands 2 → 5 → 10 km, pipelines heartbeat checks, lazily ZREMs stale drivers, and falls back to drivers finishing a trip within 900 m of pickup.' },
        { step: '03', title: 'Negotiated quote corridor', detail: 'Drivers broadcast competing quotes within a 0.85×–1.45× server-priced kobo corridor (3-layer surge across 6 Lagos corridors), with one counter-offer round (60s/35s TTLs).' },
        { step: '04', title: 'Two-lock atomic acceptance', detail: 'Acquires lock:trip-accept:{tripId} (15s NX) then driver:lock:{id} (20s NX), checks canTransitionTrip, runs a Prisma $transaction to assign + mark rivals SUPERSEDED, and releases via Lua compare-and-delete.' },
      ],
      adrs: [
        {
          id: 'ADR-01',
          title: 'Driver-first broadcast quotes over sequential offers',
          context: 'How should riders and drivers agree on fares in Lagos?',
          accepted: {
            name: 'Competing broadcast quotes in a bounded corridor',
            reason: 'Matches local fare negotiation while keeping server-computed kobo guardrails and one counter-offer cap.',
          },
          rejected: {
            name: 'Sequential 15-second single-driver offer modal',
            reason: 'High rejection latency and ignores real corridor traffic negotiation.',
          },
          cost: 'Significantly harder concurrency: many accepts can race for one driver.',
        },
        {
          id: 'ADR-02',
          title: 'Redis SET NX EX 20 + Lua compare-and-delete',
          context: 'How do we prevent two trips from booking the same driver simultaneously?',
          accepted: {
            name: 'Ephemeral Redis NX+TTL locks + Prisma transaction',
            reason: 'Crashed nodes self-heal via TTL, Lua prevents trip B from releasing trip A’s lock, and Postgres stays source of truth.',
          },
          rejected: {
            name: 'Postgres row locks on the hot dispatch path',
            reason: 'Holds DB connections open under bursty socket accepts.',
          },
          cost: 'Single Redis instance (no Redlock) — and one existing .catch(() => "OK") error path fails open and needs hardening before production.',
        },
        {
          id: 'ADR-03',
          title: 'Redis GEO set + separate 60s heartbeat keys + lazy ZREM',
          context: 'Redis GEO sets don’t support per-member expiry — how do we evict ghost drivers?',
          accepted: {
            name: 'Pipelined heartbeat lookup + lazy ZREM on search',
            reason: 'Keeps GEOSEARCH fast without a background sweep job while purging dead sockets automatically.',
          },
          rejected: {
            name: 'Periodic full-set scans in Node',
            reason: 'Extra moving part and stale windows between sweeps.',
          },
          cost: 'Two Redis structures to keep coherent per location write.',
        },
      ],
      incidents: [
        {
          tag: 'Audit · Known Weak Spot',
          title: 'A fail-open lock path caught in review',
          body: 'In orchestrator.ts:566, acquiring the trip-accept lock currently catches Redis errors with .catch(() => "OK"), treating a Redis outage as “lock acquired”. Postgres state transitions still guard the final write, but that path should fail closed before any live traffic touches it.',
        },
        {
          tag: 'Honesty Note · Unmeasured',
          title: 'Broad scope, zero production telemetry yet',
          body: 'All 7 roadmap phases and 31 backend tests (covering dispatch locks, location anti-spoofing, and state transitions) are implemented, but PulseRide has never been deployed with live keys or hammered with concurrent k6 accept storms. I list design constants here, not invented latencies.',
        },
      ],
      measured: [
        { figure: '31', detail: 'backend tests across 10 files (locks, GPS guard, state machine)' },
        { figure: '9', detail: 'admin ops console modules (dispatch tower, KYC review, settlement ledger)' },
        { figure: '2→5→10 km', detail: 'widening geo search rings with 900 m forward-dispatch fallback' },
        { figure: '55 m/s', detail: 'anti-spoofing velocity ceiling on >300 m GPS jumps' },
      ],
      openTargets: [
        'Change the Redis lock error handler from fail-open to fail-closed.',
        'Run a k6 concurrent-accept storm test to verify zero double-bookings under contention.',
        'Deploy with live Paystack, Termii OTP, and R2 credentials.',
      ],
    },
  },
  {
    slug: 'taxbracket',
    indexLabel: '04 / 04',
    featured: true,
    title: 'TaxBracket AI',
    tags: 'Financial systems · Deterministic AI',
    year: '2026',
    role: 'Creator and lead architect · solo',
    stack: 'TanStack Start, PostgreSQL, Drizzle, pgvector, OpenAI API',
    status: 'Built · deterministic Nigerian tax kernel',
    repoUrl: 'https://github.com/Chifez/tax-bracket',
    repoLabel: 'github.com/Chifez/tax-bracket',
    media: {
      type: 'image',
      src: '/assets/taxbracket-backdrop.jpg',
      alt: 'Darkroom archival financial ledgers, steel ruler, and red drafting pencil',
    },
    reel: {
      caseNumber: 'Case file 04',
      wallHeadline: 'Transfers between your own accounts tripled the tax owed.',
      wallBody:
        'Messy Nigerian bank statements carry truncated narrations. Read naively, moving ₦250k between your own accounts looks like revenue.',
      rejectedA: 'Ask the LLM to calculate the final tax liability',
      rejectedB: 'Store naira amounts as JavaScript floats',
      acceptedPrefix: 'Extract typed transactions; compute in a ',
      acceptedHighlight: 'zero-LLM kernel',
      acceptedSuffix: ' using kobo integers and 60-second internal transfer linking',
      cost: 'Rigid transaction schemas and statutory tables to maintain per Finance Act.',
      metrics: [
        { value: 0, label: 'LLM calls inside the tax kernel' },
        { value: 6, label: 'progressive bands applied deterministically' },
        { value: 60, label: 's window linking self-transfers' },
      ],
    },
    deepDive: {
      subtitle:
        'Extracts messy Nigerian bank statements with an LLM + Zod schema, retrieves statutory Finance Act clauses via pgvector, and computes personal and company income tax in a pure deterministic kernel.',
      pullQuote: 'Never ask an LLM to do arithmetic.',
      why: [
        'Tax compliance demands exact, auditable maths, but real inputs are messy PDFs and CSVs with truncated narrations like TRF/FRM CHIDI O/ACCESS/REF88213.',
        'General accounting tools lack Nigeria’s statutory rules (consolidated relief allowance, minimum tax, pension deductions), while chatbots hallucinate arithmetic that fails audits.',
      ],
      constraints: [
        { label: 'Correctness', detail: 'Zero arithmetic hallucination. Every number must be deterministic, reproducible, and backed by a statutory citation.' },
        { label: 'Money maths', detail: 'All currency stored in scaled kobo integers and exact decimals — never IEEE-754 floats.' },
      ],
      architectureSteps: [
        { step: '01', title: 'Unstructured bank statement (PDF / CSV)', detail: 'Ingests cryptic narrations with transfer codes, names, and bank fee strings.' },
        { step: '02', title: 'Semantic extractor (LLM + Zod)', detail: 'Normalises narrations into typed transactions and classifies revenue, deductible expenses, and transfers.' },
        { step: '03', title: 'Internal transfer linker + pgvector citations', detail: 'Links matching debits and credits within 60 seconds as non-taxable self-transfers; retrieves PITA, CITA, and Finance Act clauses.' },
        { step: '04', title: 'Deterministic tax kernel (zero LLM)', detail: 'Computes gross income, CRA, deductions, progressive brackets (7, 11, 15, 19, 21, 24%), and statutory minimum tax in exact decimals.' },
      ],
      adrs: [
        {
          id: 'ADR-01',
          title: 'Two-tier extraction & deterministic kernel',
          context: 'Who computes the final tax liability?',
          accepted: {
            name: 'LLM extracts typed rows; pure TypeScript kernel computes tax',
            reason: 'Separates fuzzy text reading from auditable arithmetic.',
          },
          rejected: {
            name: 'Prompting the LLM for the final figure',
            reason: 'Hallucinated maths fails audits immediately.',
          },
          cost: 'Strict transaction schemas and statutory tables to maintain.',
        },
        {
          id: 'ADR-02',
          title: 'pgvector statutory retrieval',
          context: 'Where do legal citations for deductions come from?',
          accepted: {
            name: 'Chunked Finance Acts, PITA & CITA indexed in pgvector',
            reason: 'Every deduction cites its exact statutory section.',
          },
          rejected: {
            name: 'Stuffing entire legislation into every prompt',
            reason: 'Expensive, noisy, and imprecise.',
          },
          cost: 'Embedding and re-indexing whenever a new Finance Act passes.',
        },
        {
          id: 'ADR-03',
          title: 'Scaled kobo integers & exact decimals',
          context: 'How is currency represented inside the kernel?',
          accepted: {
            name: 'Kobo integers + exact decimal helpers',
            reason: 'Prevents 0.1 + 0.2 drift from breaking filing reconciliation.',
          },
          rejected: {
            name: 'JavaScript floats',
            reason: 'Silent rounding errors compound across hundreds of rows.',
          },
          cost: 'Explicit arithmetic helpers across every calculation step.',
        },
      ],
      incidents: [
        {
          tag: 'Bug · Classification',
          title: 'The internal transfer trap',
          body: 'Moving money between a user’s own Access and GTBank accounts counted as fresh revenue and tripled calculated tax liability. Matching debit/credit pairs within 60 seconds with identical kobo amounts and counterparty metadata flags them cleanly as non-taxable internal transfers.',
        },
      ],
      measured: [
        { figure: '0', detail: 'LLM calls inside the tax computation kernel' },
        { figure: '6', detail: 'progressive tax brackets (7–24%) applied deterministically' },
      ],
      openTargets: [
        'Run a categorisation accuracy benchmark on a labelled corpus of real Nigerian bank statements.',
        'Automate statutory table updates for each new Finance Act.',
      ],
    },
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
