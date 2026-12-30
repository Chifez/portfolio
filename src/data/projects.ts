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
  statusBadge: string
  isLive: boolean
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
    gallery?: { src: string; alt: string; caption: string }[]
  }
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'motionslides',
    indexLabel: '01 / 04',
    featured: true,
    title: 'MotionSlides',
    tags: 'Canvas · Motion · Agents · MCP',
    year: '2026',
    role: 'Creator · solo · live',
    stack: 'TanStack Start, Cloudflare Workers, Drizzle, PostgreSQL, ELK, Puppeteer + FFmpeg',
    status: 'Live at motionslides.app · public docs & MCP',
    statusBadge: 'Live',
    isLive: true,
    repoUrl: 'https://github.com/Chifez/motion-slides',
    repoLabel: 'github.com/Chifez/motion-slides',
    liveUrl: 'https://motionslides.app',
    media: {
      type: 'image',
      src: '/assets/motionslides-landing.jpg',
      alt: 'Live capture of motionslides.app landing UI — Presentations engineered for systems, code, and motion',
    },
    reel: {
      caseNumber: 'Case file 01',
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
      gallery: [
        {
          src: '/assets/motionslides-canvas.jpg',
          alt: 'MotionSlides interactive Magic Move AWS VPC architecture diagram on canvas',
          caption: 'Live capture from motionslides.app — Magic Move spatial continuity across an AWS VPC architecture deck',
        },
      ],
    },
  },
  {
    slug: 'meetlite',
    indexLabel: '02 / 04',
    featured: true,
    title: 'MeetLite',
    tags: 'Real-time · Edge · Private AI',
    year: '2025 — 2026',
    role: 'Lead engineer · solo',
    stack: 'TypeScript, Cloudflare Realtime SFU, Durable Objects, PostgreSQL, Mediasoup fallback',
    status: 'In development · active monorepo (not yet publicly deployed)',
    statusBadge: 'In development',
    isLive: false,
    repoUrl: 'https://github.com/Chifez/meetlite',
    repoLabel: 'github.com/Chifez/meetlite',
    media: {
      type: 'image',
      src: '/assets/meetlite-live.jpg',
      alt: 'MeetLite dark-mode interface showing video conferencing and multiplayer architecture whiteboard',
    },
    reel: {
      caseNumber: 'Case file 02',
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
      gallery: [
        {
          src: '/assets/meetlite-room.jpg',
          alt: 'MeetLite multiplayer whiteboard with live cursors and video call participant tiles',
          caption: 'MeetLite room preview — multiplayer architecture whiteboard alongside WebRTC participant tiles',
        },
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
    status: 'In development · phases 1–7 built, not yet deployed',
    statusBadge: 'In development',
    isLive: false,
    media: {
      type: 'image',
      src: '/assets/pulseride-hero.jpg',
      alt: 'PulseRide Lagos editorial landing UI with dark corridor map and interactive 3D iPhone driver quotes',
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
      gallery: [
        {
          src: '/assets/pulseride-dispatch.jpg',
          alt: 'PulseRide Ops Dispatch Tower showing live Lagos fleet map, active trips queue, and security audit inspector',
          caption: 'PulseRide Ops Console — live Lagos dispatch tower with active trip queue and GPS breadcrumb audit inspector',
        },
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
    stack: 'TanStack Start, PostgreSQL, Drizzle, pgvector, pg-boss, Cloudflare R2, pdfjs-dist, Tesseract.js',
    status: 'Deployment paused · public repo (active development)',
    statusBadge: 'Deployment paused',
    isLive: false,
    repoUrl: 'https://github.com/Chifez/tax-bracket',
    repoLabel: 'github.com/Chifez/tax-bracket',
    media: {
      type: 'image',
      src: '/assets/taxbracket-ui.png',
      alt: 'TaxBracket AI web application interface for Nigerian bank statements and tax filings',
    },
    reel: {
      caseNumber: 'Case file 04',
      wallHeadline: 'Scanned PDFs break parsers. Overlaps double-count tax.',
      wallBody:
        'Nigerian bank statements arrive as scanned PDFs, CSVs, and spreadsheets with wildly different layouts. Ask an LLM to extract and add them up and it hallucinates.',
      rejectedA: 'Let GPT-4o extract every row and compute the tax',
      rejectedB: 'Trust pdfjs text alone and assume no overlapping uploads',
      acceptedPrefix: 'Model maps only the ',
      acceptedHighlight: 'header row',
      acceptedSuffix: '. Spatial bucketing + 3-worker Tesseract OCR extract rows; SHA-256 drops duplicates; zero-AI Tax Act 2025 kernel',
      cost: 'R2 uploads, pg-boss workers, and Tesseract worker teardown.',
      metrics: [
        { value: 0, label: 'AI calls in tax-calculator.ts' },
        { value: 6, label: 'Tax Act 2025 bands (0%–25%)' },
        { value: 3, label: 'parallel Tesseract OCR workers' },
      ],
    },
    deepDive: {
      subtitle:
        'Parses messy Nigerian bank statements (PDF, CSV, XLSX) with tiered spatial extraction + Tesseract OCR, deduplicates overlapping uploads via SHA-256, and computes Nigeria Tax Act 2025 liability in a zero-AI deterministic kernel.',
      pullQuote: 'Never ask an LLM to do arithmetic.',
      why: [
        'Nigerian taxpayers deal with statements from GTBank, Access, UBA, Zenith, and First Bank — each with different date formats, split or signed debit/credit columns, truncated narrations, and image-only scanned PDFs.',
        'General accounting tools don’t implement the Nigeria Tax Act 2025 (effective January 1, 2026: ₦800k zero-rate threshold, 0%–25% progressive bands, and Rent Relief capped at ₦500k), while chatbots hallucinate arithmetic that fails audits.',
      ],
      constraints: [
        { label: 'Zero-AI maths', detail: 'tax-calculator.ts is strictly deterministic — no LLM calls, no estimation. GPT-4o explains precomputed aggregates grounded by pgvector chunks.' },
        { label: 'Scanned PDFs', detail: 'Many Nigerian bank exports are flat image PDFs where pdfjs-dist extracts under 50 characters and requires automatic OCR fallback.' },
        { label: 'Overlapping uploads', detail: 'Users routinely upload Jan–Mar and Mar–Jun statements; March transactions must never be counted twice.' },
      ],
      architectureSteps: [
        { step: '01', title: 'R2 upload → pg-boss worker queue', detail: 'Bank statements upload to Cloudflare R2 and enqueue a durable parse job processed asynchronously by scripts/worker.ts.' },
        { step: '02', title: 'Tiered PDF spatial parser + OCR', detail: 'Tier 1 extracts text coordinates in parallel via pdfjs-dist (virtual Y page offsets of 10,000). If <50 chars return, Tier 2 renders pages at 2× and runs a 3-worker Tesseract.js scheduler with guaranteed cleanup.' },
        { step: '03', title: 'Header-only LLM → bounding-box extraction', detail: 'detectHeadersWithLLM identifies only the header row and maps columns. Deterministic geometry assigns every word by horizontal center point (itemCenterX) into structured rows.' },
        { step: '04', title: 'Zero-AI normalizer & SHA-256 deduplicator', detail: 'Regex rules classify salary, stamp duty/EMTL, COT, PenCom, NHF, and NIP/NIBSS transfers. SHA-256 hashes (date|amount|direction|bank|desc[:50]) deduplicate both in-batch and against existing Postgres rows.' },
        { step: '05', title: 'Nigeria Tax Act 2025 kernel + pgvector RAG', detail: 'calculateTaxLiability applies the 6 progressive bands (0%, 15%, 18%, 21%, 23%, 25%), Rent Relief (min ₦500k or 20% of rent), Pension (8%), and NHF (2.5%), while pgvector cosine retrieval grounds chat explanations.' },
      ],
      adrs: [
        {
          id: 'ADR-01',
          title: 'Header-only LLM + spatial bounding-box extraction',
          context: 'How do we parse inconsistent Nigerian bank table layouts without sending thousands of rows through an LLM?',
          accepted: {
            name: 'LLM detects header row & column mapping; deterministic X/Y bucketing extracts rows',
            reason: 'Cuts token cost dramatically and guarantees every extracted number matches the document verbatim.',
          },
          rejected: {
            name: 'Feeding raw PDF pages to GPT-4o to output JSON rows',
            reason: 'Expensive on multi-page statements and prone to silently dropping or hallucinating rows.',
          },
          cost: 'Maintaining row-bucketing heuristics and multi-line narration merging.',
        },
        {
          id: 'ADR-02',
          title: 'Tiered pdfjs-dist → 3-worker Tesseract OCR fallback',
          context: 'What happens when a customer uploads a scanned, image-only bank statement PDF?',
          accepted: {
            name: 'Automatic fallback when Tier 1 yields <50 chars, terminating workers in finally',
            reason: 'Handles both native digital statements fast and scanned statements reliably without leaking OCR workers.',
          },
          rejected: {
            name: 'Rejecting scanned PDFs or running OCR on every upload',
            reason: 'Rejecting breaks real user statements; always running OCR wastes CPU on clean digital PDFs.',
          },
          cost: 'Worker container memory footprint (a FastAPI + pdfplumber Tier-3 fallback microservice exists in-repo, not yet wired in).',
        },
        {
          id: 'ADR-03',
          title: 'SHA-256 cross-statement deduplication',
          context: 'How do we prevent double-counting when a user uploads overlapping date ranges?',
          accepted: {
            name: 'Deterministic SHA-256 hash checked in-batch and against existing user rows in Postgres',
            reason: 'Idempotent statement ingestion across re-uploads without asking users to trim PDFs manually.',
          },
          rejected: {
            name: 'Blindly inserting every parsed row per upload',
            reason: 'Overlapping months silently double taxable income.',
          },
          cost: 'Identical same-day, same-amount, same-narration transactions can collide if bank refs are truncated.',
        },
        {
          id: 'ADR-04',
          title: 'Zero-AI Nigeria Tax Act 2025 kernel + pgvector RAG',
          context: 'Who computes tax liability and reliefs versus who explains them in chat?',
          accepted: {
            name: 'Pure TypeScript tax-calculator.ts for all numbers + pgvector cosine retrieval for chat grounding',
            reason: 'Auditable brackets (0%–25%), Rent Relief, Pension, NHF, and threshold flags — zero arithmetic hallucination.',
          },
          rejected: {
            name: 'Asking GPT-4o to calculate tax directly from context',
            reason: 'Mixes up old PITA/CRA brackets with the 2026 Nigeria Tax Act rates and hallucinates totals.',
          },
          cost: 'Keeping statutory tables and RAG knowledge chunks in sync with Finance Act updates.',
        },
      ],
      incidents: [
        {
          tag: 'Parsing · Real-World Input',
          title: 'Image-only bank statements returning empty text',
          body: 'Several Nigerian bank PDFs embed statements as rasterized images, returning fewer than 50 characters from pdfjs-dist. Adding a Tier-2 fallback that rasterizes pages at 2× scale and runs up to 3 parallel Tesseract.js workers — rebuilding word bounding boxes with virtual page offsets so the exact same column-bucketing code works unchanged — solved scanned uploads without splitting the downstream pipeline.',
        },
        {
          tag: 'Honesty Note · Open Gaps',
          title: 'No automated test suite yet & hosting paused',
          body: 'TaxBracket AI’s Railway deployment is currently paused, and while the parser, normalizer, deduplicator, pg-boss worker, and tax kernel are all built in Chifez/tax-bracket, there are still zero unit/integration test files in the repo and Tier-3 Python fallback isn’t wired in yet.',
        },
      ],
      measured: [
        { figure: '0', detail: 'LLM calls inside tax-calculator.ts (strictly deterministic)' },
        { figure: '6', detail: 'Nigeria Tax Act 2025 brackets (0%, 15%, 18%, 21%, 23%, 25%)' },
        { figure: '3', detail: 'parallel Tesseract.js OCR workers with guaranteed termination' },
        { figure: '100', detail: 'row batch size for Postgres transaction inserts with SHA-256 dedup' },
      ],
      openTargets: [
        'Add Vitest unit & fixture tests covering tax-calculator.ts, normalizer.ts, and deduplicator.ts (0 test files today).',
        'Wire the existing Python pdfplumber microservice as Tier-3 fallback when OCR yields <50 chars.',
        'Re-enable Railway hosting or migrate deployment once the test suite is in place.',
      ],
      gallery: [
        {
          src: '/assets/taxbracket-ui.png',
          alt: 'TaxBracket AI web application interface for Nigerian bank statements and tax filings',
          caption: 'TaxBracket AI interface — statement upload, chat analysis, and Nigeria Tax Act 2025 filing reports',
        },
      ],
    },
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
