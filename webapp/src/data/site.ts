// Single source of truth for Northlatch Labs LLC commercial copy and links.
// Entity: Northlatch Labs LLC (Wyoming Filing ID 2026-002064040).
// Focus: Cybersecurity & Applied AI Engineering. Zero public prices (quoted upon inquiry).

export const SITE = {
  name: 'Northlatch Labs',
  legalName: 'Northlatch Labs LLC',
  filingId: '2026-002064040',
  jurisdiction: 'Wyoming, USA',
  tagline: 'Cybersecurity & Applied AI Engineering',
  description:
    'Northlatch Labs LLC (Wyoming Filing ID 2026-002064040) is an engineering company specializing in receipt-backed autonomous penetration testing (Northlatch Sentinel), automated CI security verification (ProtocolX Verify), multi-provider AI gateways, and governed private AI infrastructure.',
  origin: 'https://northlatch.tech',
  legacyOrigin: 'https://projectxprotocol.dev',
  contactEmail: 'hello@projectxprotocol.dev',
  securityEmail: 'security@projectxprotocol.dev',
  privacyEmail: 'privacy@projectxprotocol.dev',
  legalEmail: 'legal@projectxprotocol.dev',
  primaryCta: { label: 'Start a Project', href: '/contact' },
  secondaryCta: { label: 'Explore Solutions', href: '/#solutions' },
  family: [
    { label: 'northlatch.tech/sentinel', url: 'https://northlatch.tech/sentinel' },
    { label: 'northlatch.tech/verify', url: 'https://northlatch.tech/verify' },
    { label: 'gridframes.app', url: 'https://gridframes.app' },
    { label: 'synappse.work', url: 'https://synappse.work' },
    { label: 'GitHub', url: 'https://github.com/Northlatch-Labs-LLC' },
  ],
};

export interface Product {
  slug: string;
  category: string;
  name: string;
  status: string;
  audience: string;
  headline: string;
  summary: string;
  bullets: string[];
  priceLabel: string;
  priceDetail: string;
  primaryCta: string;
  primaryHref: string;
  external: boolean;
  secondaryCta: string | null;
  secondaryHref: string | null;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'sentinel',
    category: 'Autonomous Pentesting',
    name: 'Northlatch Sentinel',
    status: 'Flagship · Live',
    audience: 'SaaS, fintech, Web3 & AI teams',
    headline: 'Autonomous penetration testing that keeps its receipts',
    summary:
      'Goal-driven offensive security platform combining a dual-graph reasoning engine, recording MITM HTTP proxy, frozen egress allowlists, recurring estate schedules, and automated fix retesting — delivered in 72 hours or continuously.',
    bullets: [
      'Verified findings backed by captured HTTP PoCs & SHA-256 bundles',
      'DNS-TXT + signed Rules of Engagement gating, frozen egress & noise governor',
      'Automated fix retester & scheduled recurring estate scans (v0.4.0)',
    ],
    priceLabel: '72h Audit / PTaaS',
    priceDetail: '72h Exposure Audit · Continuous PTaaS · Private Appliance — contact for pricing',
    primaryCta: 'Explore Sentinel',
    primaryHref: '/sentinel',
    external: false,
    secondaryCta: 'Book 72h Audit',
    secondaryHref: '/contact#topic-sentinel',
  },
  {
    slug: 'verify',
    category: 'Contract Security CI',
    name: 'ProtocolX Verify',
    status: 'Live',
    audience: 'Engineering teams shipping Sui Move',
    headline: 'Automated CI checks with reproducible SHA-256 proof',
    summary:
      'Run five automated security gates — including mutation smoke testing — on every pull request. Generate a cryptographic SHA-256 evidence bundle auditors and release leads can independently re-derive.',
    bullets: [
      '5 gates: build, digest, tests, pin, mutation-smoke',
      'Re-derivable SHA-256 bundle.json on every pull request',
      'Self-hosted GitHub Action, managed runners & turnkey First Reports',
    ],
    priceLabel: 'CI Action & Hosted App',
    priceDetail: 'GitHub Action, Hosted App & First Report — contact for pricing',
    primaryCta: 'Explore Verify & Demo',
    primaryHref: '/verify',
    external: false,
    secondaryCta: 'Request First Report',
    secondaryHref: '/contact#topic-verify',
  },
  {
    slug: 'gateways',
    category: 'Inference Routing',
    name: 'AI Gateways & Routers',
    status: 'Live',
    audience: 'Organizations scaling multi-model AI',
    headline: '44-provider / 111-model LLM gateway with automatic failover',
    summary:
      'Connect production applications to 44 AI providers and 111 models through one unified endpoint — speaking OpenAI, Anthropic, Gemini, Ollama, and MCP wire formats with failover, quota tracking, caching, and cost control.',
    bullets: [
      'Unified API across OpenAI, Anthropic, Gemini, Ollama & MCP wire formats',
      'Automatic provider failover, rate-limit cooldowns & response caching',
      'Self-hosted Node/Express + SQLite router with operator dashboard',
    ],
    priceLabel: 'Self-Hosted / License',
    priceDetail: 'Commercial licensing & private rollout — contact for pricing',
    primaryCta: 'License AI Gateway',
    primaryHref: '/contact#topic-gateways',
    external: false,
    secondaryCta: 'Inspect Gateway Repo',
    secondaryHref: 'https://github.com/Northlatch-Labs-LLC/xlaunch-gateway',
  },
  {
    slug: 'hivex',
    category: 'Agent Control Plane',
    name: 'Hivex',
    status: 'Open Source',
    audience: 'Engineering & security operations teams',
    headline: 'Loopback governance plane with T0–T3 human approval gates',
    summary:
      'Single loopback Go binary combining an embedded React console, provider-neutral inference router, T0–T3 Gridframe human approval gates, and 8 append-only audit ledgers for regulated automation.',
    bullets: [
      'Loopback-only execution (127.0.0.1:7891) & single-binary deployment',
      'Mandatory T0–T3 human approval gates & cost/token metering',
      'Audit-logged policy enforcement across Claude Code, Codex & local runtimes',
    ],
    priceLabel: 'MIT Open Source',
    priceDetail: 'Open-source control plane · enterprise deployment support upon inquiry',
    primaryCta: 'View Hivex on GitHub',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/hivex',
    external: true,
    secondaryCta: 'Request Enterprise Setup',
    secondaryHref: '/contact#topic-hivex',
  },
  {
    slug: 'synappse',
    category: 'AI Team Runtime',
    name: 'Synappse',
    status: 'Live',
    audience: 'Teams, operators & enterprises',
    headline: 'Role-governed AI collaboration with strict plugin permissions',
    summary:
      'Give teams shared AI workspaces with explicit role boundaries, persistent organizational memory, workspace-governed MCP/plugin authorization, and verifiable execution audit logs.',
    bullets: [
      'Multi-role threads with scoped permissions & persistent team memory',
      'Workspace-governed plugins, MCP access & session audit trails',
      'Managed cloud workspace or self-hosted organizational deployment',
    ],
    priceLabel: 'Cloud & Self-Hosted',
    priceDetail: 'Managed cloud workspace & team rollouts — contact for pricing',
    primaryCta: 'Launch Synappse',
    primaryHref: 'https://synappse.work',
    external: true,
    secondaryCta: 'Ask About Team Rollouts',
    secondaryHref: '/contact#topic-synappse',
  },
  {
    slug: 'machines',
    category: 'Isolated Hosting & Local AI',
    name: 'GridFrames & Private AI',
    status: 'Live',
    audience: 'Teams needing isolated or offline compute',
    headline: 'Isolated application PaaS and air-gapped macOS inference',
    summary:
      'Deploy isolated workloads, databases, and client Sentinel nodes on GridFrames PaaS (gridframes.app), or keep sensitive workloads 100% air-gapped on existing Macs via Kestrel (hardware-accelerated Metal kernels engineered specifically for Intel+AMD Macs).',
    bullets: [
      'GridFrames PaaS isolates dedicated client applications & private pods',
      'Kestrel unlocks ~61 t/s local LLMs on legacy Intel+AMD dGPU Macs vs slow CPU fallbacks',
      'Zero cloud data egress, zero telemetry, and commercial dual-licensing available',
    ],
    priceLabel: 'Managed PaaS / Dual-License',
    priceDetail: 'GridFrames hosting & private Kestrel deployments — contact for pricing',
    primaryCta: 'Open GridFrames',
    primaryHref: 'https://gridframes.app',
    external: true,
    secondaryCta: 'Scope Private Deployment',
    secondaryHref: '/contact#topic-gridframes',
  },
];

export const PLATFORM_PRODUCTS: Product[] = [];

export interface SolutionMatch {
  id: string;
  tabLabel: string;
  goal: string;
  recommended: string;
  badge: string;
  problem: string;
  solution: string;
  pricing: string;
  timeToLive: string;
  highlights: string[];
  primaryLabel: string;
  primaryHref: string;
  primaryExternal: boolean;
  secondaryLabel: string;
  secondaryHref: string;
}

export const SOLUTION_MATCHES: SolutionMatch[] = [
  {
    id: 'sentinel',
    tabLabel: 'Pentesting (Sentinel)',
    goal: 'Uncover real, receipt-backed vulnerabilities in 72 hours or continuously',
    recommended: 'Northlatch Sentinel',
    badge: 'Flagship PTaaS · v0.4.0',
    problem: 'Legacy pentests take weeks to deliver a static PDF and go stale after one deploy, while automated scanners flood engineers with unverified noise.',
    solution: 'Northlatch Sentinel uses dual-graph offensive exploration, a recording MITM proxy, frozen allowlisted egress scopes, and an automated retester to deliver HTTP-proven findings and SHA-256 evidence bundles.',
    pricing: '72h Audit · Continuous PTaaS · Private Appliance — quoted upon inquiry',
    timeToLive: '72-hour audit delivery',
    highlights: [
      'Every verified finding carries verbatim HTTP request/response proof',
      'DNS-TXT + signed Rules of Engagement gating, HMAC egress proxy & rate governor',
      'Signed mutual NDA, W-9, and Certificate of Good Standing provided prior to kickoff',
    ],
    primaryLabel: 'Explore Northlatch Sentinel',
    primaryHref: '/sentinel',
    primaryExternal: false,
    secondaryLabel: 'Book a 72h Audit',
    secondaryHref: '/contact#topic-sentinel',
  },
  {
    id: 'verify',
    tabLabel: 'CI Verification (Verify)',
    goal: 'Ship Sui Move contracts with reproducible SHA-256 CI proof',
    recommended: 'ProtocolX Verify',
    badge: 'GitHub Action & SaaS',
    problem: 'Passing unit tests leaves assertion gaps untested, and point-in-time manual audits miss regressions introduced in subsequent pull requests.',
    solution: 'ProtocolX Verify runs 5 automated gates (build, digest, tests, pin, mutation-smoke) on every pull request and outputs a re-derivable SHA-256 evidence bundle.',
    pricing: 'Open GitHub Action · Hosted App · First Report — quoted upon inquiry',
    timeToLive: '2 minutes via GitHub Action',
    highlights: [
      'Deletes assertions in mutation-smoke to measure real test suite coverage',
      'Produces a portable bundle.json engineers and auditors can verify locally',
      'Pairs with open-source Sui Move Security Skills vulnerability detectors',
    ],
    primaryLabel: 'Try Live Bundle Verifier & Docs',
    primaryHref: '/verify',
    primaryExternal: false,
    secondaryLabel: 'Request a First Report',
    secondaryHref: '/contact#topic-verify',
  },
  {
    id: 'gateways',
    tabLabel: 'LLM Routing (Gateways)',
    goal: 'Route 44 AI providers and 111 models with automatic failover',
    recommended: 'AI Gateways & Routers',
    badge: 'Self-Hosted & Licensed',
    problem: 'Depending on a single AI provider creates outages, rate-limit bottlenecks, and brittle SDK rewrites whenever models or quotas shift.',
    solution: 'Northlatch AI Gateways & Routers expose one endpoint speaking OpenAI, Anthropic, Gemini, Ollama, and MCP with automatic failover and caching.',
    pricing: 'Self-hosted deployment · commercial license upon inquiry',
    timeToLive: 'Same-day setup',
    highlights: [
      'Unified routing across 44 providers and 111 models from one endpoint',
      'Automatic provider failover, rate-limit protection, and cooldown tracking',
      'Built-in response caching, token metering, and operator dashboard',
    ],
    primaryLabel: 'Inspect Gateway Source',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/xlaunch-gateway',
    primaryExternal: true,
    secondaryLabel: 'License AI Gateway',
    secondaryHref: '/contact#topic-gateways',
  },
  {
    id: 'hivex',
    tabLabel: 'Agent Governance (Hivex)',
    goal: 'Enforce approval gates and audit ledgers over autonomous tools',
    recommended: 'Hivex',
    badge: 'MIT Open Source · Go',
    problem: 'Autonomous coding and operational scripts lack hard human-in-the-loop approval checkpoints, spend limits, and tamper-evident execution logs.',
    solution: 'Hivex packages a loopback-only Go control plane (127.0.0.1:7891) with T0–T3 Gridframe approval gates and 8 append-only audit ledgers.',
    pricing: 'MIT Open Source · enterprise deployment & support upon inquiry',
    timeToLive: 'Single Go binary deploy',
    highlights: [
      'Loopback-bound control plane isolating broker and inference routes',
      'Mandatory T0–T3 approval policy gates before high-risk actions execute',
      'Structured CSV audit ledgers and real-time token/cost metering',
    ],
    primaryLabel: 'View Hivex on GitHub',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/hivex',
    primaryExternal: true,
    secondaryLabel: 'Request Enterprise Setup',
    secondaryHref: '/contact#topic-hivex',
  },
  {
    id: 'synappse',
    tabLabel: 'AI Workspaces (Synappse)',
    goal: 'Operate AI workflows under organizational role and plugin controls',
    recommended: 'Synappse',
    badge: 'Cloud & Self-Hosted',
    problem: 'Unmonitored individual chat accounts scatter company context, lack role permissions, and expose internal tools without audit trails.',
    solution: 'Synappse gives engineering and ops teams shared AI workspaces with role-scoped access, governed MCP/plugin permissions, and shared organizational memory.',
    pricing: 'Cloud Workspace · Team Plan · Self-Hosted — contact for pricing',
    timeToLive: 'Same-day onboarding',
    highlights: [
      'Explicit session approvals & audit logs for tool and intranet access',
      'Role-scoped shared memory across engineering and security teams',
      'Cloud workspace at synappse.work or private self-hosted deployment',
    ],
    primaryLabel: 'Launch Synappse',
    primaryHref: 'https://synappse.work',
    primaryExternal: true,
    secondaryLabel: 'Ask About Team / Self-Hosted',
    secondaryHref: '/contact#topic-synappse',
  },
  {
    id: 'paas',
    tabLabel: 'Private Infra (GridFrames)',
    goal: 'Deploy isolated pods or keep inference 100% air-gapped locally',
    recommended: 'GridFrames & Private AI',
    badge: 'gridframes.app · Local Metal',
    problem: 'Shared cloud runners create tenant-isolation concerns, while legacy Intel+AMD workstations struggle with unaccelerated local model inference.',
    solution: 'GridFrames PaaS runs dedicated single-tenant pods for apps and Sentinel instances, while Kestrel provides hardware-accelerated local inference offline on macOS.',
    pricing: 'Managed PaaS · Commercial Dual-License — contact for pricing',
    timeToLive: 'Same-day provisioning',
    highlights: [
      'Dedicated tenant isolation for security and production backend services',
      'Local offline LLMs, Whisper, and diffusion engineered cleanly for macOS Metal',
      'Zero external telemetry; full data residency under client infrastructure',
    ],
    primaryLabel: 'Open GridFrames',
    primaryHref: 'https://gridframes.app',
    primaryExternal: true,
    secondaryLabel: 'Scope Private Infra',
    secondaryHref: '/contact#topic-gridframes',
  },
  {
    id: 'custom',
    tabLabel: 'Custom Engineering',
    goal: 'Commission a security engagement, gateway rollout, or custom build',
    recommended: 'Northlatch Custom Engineering',
    badge: '1-Day Scoping',
    problem: 'Off-the-shelf tooling rarely matches bespoke VPC egress constraints, CI compliance policies, or custom model-routing topologies.',
    solution: 'Northlatch Labs LLC designs, hardens, and delivers bespoke security automation, private inference appliances, and gateway deployments with full documentation.',
    pricing: 'Fixed-scope proposal delivered within 1 business day',
    timeToLive: 'Scoped in 24 hours',
    highlights: [
      'Wyoming LLC (2026-002064040) · Signed W-9 & Mutual NDA provided upfront',
      'Honest scoping: if an off-the-shelf tool solves it, we recommend it first',
      'Delivered with reproducible test suites and clean handoff runbooks',
    ],
    primaryLabel: 'Request a Scoped Proposal',
    primaryHref: '/contact#topic-sales',
    primaryExternal: false,
    secondaryLabel: 'Review Onboarding Process',
    secondaryHref: '/start',
  },
];

export const ALSO = [
  {
    name: 'Sui Move Security Skills',
    live: 'CC BY-SA 4.0',
    external: 'https://github.com/Northlatch-Labs-LLC/sui-move-security-skills',
    text: 'Nine open-standard vulnerability detectors for Sui Move static review and AI coding assistants.',
    href: null,
  },
  {
    name: 'Northlatch Labs GitHub',
    live: 'OPEN SOURCE',
    external: 'https://github.com/Northlatch-Labs-LLC',
    text: 'Inspectable repositories for Hivex, ProtocolX Verify, Xlaunch Gateway, and Synapse under Northlatch Labs LLC.',
    href: null,
  },
];

export const IN_LAB: { name: string; live: string; text: string; href: string }[] = [];

export const WHY_NOW_REASONS = [
  {
    step: '01',
    track: 'Security & Deal Velocity',
    title: 'Close real attack paths before attackers or enterprise buyers find them',
    time: '72-Hour Proof',
    description:
      'Weekly releases create fresh API, auth, and contract surface that annual point-in-time pentests miss and noisy scanners fail to verify.',
    steps: [
      'Prove real exploitability in 72 hours with captured HTTP PoCs instead of waiting weeks for static PDFs.',
      'Unblock enterprise security questionnaires and SOC 2 audits with verifiable SHA-256 bundles and automatic patch retesting.',
      'Protect Sui Move releases on every pull request with ProtocolX Verify CI gates.',
    ],
    ctaLabel: 'Book a 72h Sentinel Audit',
    ctaHref: '/contact#topic-sentinel',
  },
  {
    step: '02',
    track: 'Governed AI Operations',
    title: 'Stop leaking data across ungoverned AI chats and single-vendor APIs',
    time: 'Zero Lock-In',
    description:
      'Ad-hoc prompting across unmonitored consumer tools creates data-egress risk, single-provider outages, and audit blind spots.',
    steps: [
      'Enforce Synappse workspace permissions, Hivex T0–T3 human approval gates, and append-only audit ledgers.',
      'Eliminate single-provider downtime via AI Gateways & Routers spanning 44 providers and 111 models.',
      'Keep sensitive engineering inference offline on local hardware or inside isolated GridFrames pods.',
    ],
    ctaLabel: 'Explore AI & Security Systems',
    ctaHref: '/#solutions',
  },
  {
    step: '03',
    track: 'Corporate Accountability',
    title: 'Engage a verifiable US LLC with clear legal scope from day one',
    time: '1-Day Scope',
    description:
      'Security and infrastructure vendors must pass legal, procurement, and operational scrutiny before touching production systems.',
    steps: [
      'Northlatch Labs LLC (Wyoming Filing ID 2026-002064040) provides W-9, mutual NDA, Certificate of Good Standing, and signed Rules of Engagement.',
      'Inspect open-source verification tooling and core architecture directly on github.com/Northlatch-Labs-LLC.',
      'Receive fixed scope, transparent commercial terms, and delivery milestones within one business day.',
    ],
    ctaLabel: 'Contact Northlatch Labs',
    ctaHref: '/contact#topic-sales',
  },
];

export const ONBOARDING_PATHS = [
  {
    step: '01',
    track: '72-Hour Exposure Audit',
    title: 'Launch a scoped Northlatch Sentinel sprint',
    time: '72h Delivery',
    description:
      'Recommended starting point for SaaS, fintech, and AI teams preparing for enterprise diligence, launches, or compliance reviews.',
    steps: [
      'Execute mutual NDA and 1-page Rules of Engagement; prove target ownership via _northlatch-verify DNS TXT.',
      'Northlatch Sentinel runs dual-graph exploration behind frozen egress and rate limits.',
      'Receive verbatim HTTP PoC receipts, Executive PDF, SHA-256 verification bundle, and a patch retest pass.',
    ],
    ctaLabel: 'Book a 72h Sentinel Audit',
    ctaHref: '/contact#topic-sentinel',
  },
  {
    step: '02',
    track: 'CI & Gateway Adoption',
    title: 'Adopt Verify CI gates or open-source governance tooling',
    time: 'Same Day',
    description:
      'Best for engineering teams integrating ProtocolX Verify into GitHub Actions, deploying Hivex, or evaluating AI Gateways.',
    steps: [
      'Inspect public source code and run ProtocolX Verify locally or via GitHub Actions.',
      'Configure AI Gateways & Routers or Hivex T0–T3 approval gates against your model endpoints.',
      'Contact Northlatch Labs for Hosted App retention, turnkey First Reports, or commercial licensing.',
    ],
    ctaLabel: 'Open Onboarding Guide',
    ctaHref: '/start',
  },
  {
    step: '03',
    track: 'Continuous PTaaS & Enterprise',
    title: 'Continuous assurance, isolated pods & custom deployments',
    time: 'Proposal in 1 Business Day',
    description:
      'Built for organizations requiring weekly/bi-weekly recurring Sentinel scans, dedicated GridFrames pods, or customer-VPC appliances.',
    steps: [
      'Share your target environment, compliance timeline, and procurement requirements.',
      'Receive Wyoming LLC documentation (W-9, Certificate of Good Standing, Mutual NDA) and fixed commercial quote in 24 hours.',
      'Deploy with continuous estate schedules, automated retester verification, and Slack/Jira/Linear sync.',
    ],
    ctaLabel: 'Talk to Northlatch Labs',
    ctaHref: '/contact#topic-sales',
  },
];

export const FAQS = [
  {
    q: 'What is Northlatch Labs LLC and how can we verify the legal entity?',
    a: 'Northlatch Labs LLC is a Wyoming registered limited liability company (Wyoming Secretary of State Filing ID 2026-002064040), dedicated to cybersecurity (Northlatch Sentinel & ProtocolX Verify) and applied AI engineering (AI Gateways, Hivex, Synappse, and GridFrames). Before any commercial contract or authorized penetration test begins, we provide our Certificate of Good Standing, signed IRS W-9, mutual NDA, and executed Rules of Engagement.',
  },
  {
    q: 'How is Northlatch Sentinel authorized and prevented from impacting production?',
    a: 'Zero scanning occurs without prior written authorization and domain verification via _northlatch-verify DNS TXT records. Every run locks an immutable egress allowlist (SENTINEL_EGRESS_ENFORCE=strict), applies a rate-limited token-bucket noise governor with automatic 429/503 backoff, and enforces compiled safety deny floors.',
  },
  {
    q: 'Why does Northlatch Labs keep pricing customized to inquiry?',
    a: 'Enterprise scope varies meaningfully across domain count, API complexity, compliance mapping requirements, and deployment topology (managed pod vs. customer VPC appliance). We provide a clear, written fixed-scope quote within one business day of receiving your inquiry.',
  },
  {
    q: 'What open-source code and verification artifacts can our engineers inspect beforehand?',
    a: 'ProtocolX Verify, Hivex, Xlaunch Gateway, and Sui Move Security Skills are published under github.com/Northlatch-Labs-LLC. On /verify, teams can re-derive cryptographic SHA-256 evidence bundles directly in the browser without sending code to our servers.',
  },
];
