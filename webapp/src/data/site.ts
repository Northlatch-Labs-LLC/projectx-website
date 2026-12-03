// Single source of truth for Northlatch Labs commercial copy, pricing, and links.
// Every product, price, repo, and URL reflects verified public surfaces and GitHub repositories
// under github.com/Northlatch-Labs-LLC and github.com/0xda7 as of 2026-11-26.

export const SITE = {
  name: 'Northlatch Labs',
  legalName: 'Northlatch Labs LLC',
  tagline: 'Autonomous Penetration Testing, AI Workforces & Verifiable Software',
  description:
    'Northlatch Labs LLC is led by Northlatch Sentinel (receipt-backed autonomous penetration testing) alongside eleven independent commercial systems: Synappse, GridFrames PaaS, Xlaunch, AI Gateways & Routers, Hivex, Kestrel AI Engine, Kestrel Surgical, Weir Social, ProtocolX, ProtocolX Verify, and Sui Move Security Skills.',
  origin: 'https://northlatch.tech',
  legacyOrigin: 'https://projectxprotocol.dev',
  contactEmail: 'hello@projectxprotocol.dev',
  securityEmail: 'security@projectxprotocol.dev',
  privacyEmail: 'privacy@projectxprotocol.dev',
  legalEmail: 'legal@projectxprotocol.dev',
  primaryCta: { label: 'Start a Project', href: '/contact' },
  secondaryCta: { label: 'Explore Solutions', href: '/#solutions' },
  family: [
    { label: 'synappse.work', url: 'https://synappse.work' },
    { label: 'gridframes.app', url: 'https://gridframes.app' },
    { label: 'xlaunch.work', url: 'https://xlaunch.work' },
    { label: 'weir.social', url: 'https://weir.social' },
    { label: 'protocolx.io', url: 'https://protocolx.io' },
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
      'DNS-TXT + signed RoE gating, frozen egress & noise governor',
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
    slug: 'synappse',
    category: 'AI Team Runtime',
    name: 'Synappse',
    status: 'Live',
    audience: 'Teams, operators & enterprises',
    headline: 'Turn AI into a governed digital team',
    summary:
      'Move beyond isolated chat windows. Synappse gives your organization shareable AI teammates with defined roles, shared memory, workspace plugin/MCP permissions, local execution bridges, and event-driven triggers.',
    bullets: [
      'Multi-role threads with persistent shared team memory',
      'Workspace-governed plugins, MCP access & audit trails',
      'Self-hostable open runtime or managed cloud workspace',
    ],
    priceLabel: 'Cloud & Self-Hosted',
    priceDetail: 'Managed cloud workspace & team rollouts — contact for pricing',
    primaryCta: 'Launch Synappse',
    primaryHref: 'https://synappse.work',
    external: true,
    secondaryCta: 'Self-hosting & GitHub',
    secondaryHref: 'https://github.com/Northlatch-Labs-LLC/synapse',
  },
  {
    slug: 'machines',
    category: 'Northlatch PaaS',
    name: 'GridFrames',
    status: 'Live',
    audience: 'Product teams, self-hosters & autonomous software',
    headline: 'Northlatch PaaS for deploying code, apps & the Xlaunch IDE',
    summary:
      'Our in-house Platform-as-a-Service (gridframes.app) built and operated by Northlatch Labs LLC to deploy and self-host production applications, machines, and the Xlaunch IDE — without hiring a DevOps team.',
    bullets: [
      'Self-host and deploy web apps, databases & agent workloads',
      'Hosts the Xlaunch IDE alongside transparent plan-based machines',
      'Funded cleanly by plan / SUI credits with programmatic provisioning',
    ],
    priceLabel: 'Managed PaaS',
    priceDetail: 'Owned & operated by Northlatch Labs LLC · contact for plan details',
    primaryCta: 'Open GridFrames',
    primaryHref: 'https://gridframes.app',
    external: true,
    secondaryCta: 'Discuss hosting',
    secondaryHref: '/contact#topic-gridframes',
  },
  {
    slug: 'xlaunch',
    category: 'Autonomous Coding Harness',
    name: 'Xlaunch',
    status: 'Live',
    audience: 'Engineering teams & technical operators',
    headline: 'Autonomous coding harness with 21 tools & browser workbench',
    summary:
      'An autonomous AI coding assistant (xlaunch.work, with the Xlaunch IDE also hosted on GridFrames) equipped with 21 tools, persistent shell, live shared browser workbench, and replayable JSONL sessions.',
    bullets: [
      '21 tools, persistent shell, LSP lookups & replayable JSONL sessions',
      'Live shared browser workbench & parallel subagent execution',
      'Runs across macOS, Windows, Linux, CLI, and GridFrames PaaS',
    ],
    priceLabel: 'Desktop, CLI & Cloud',
    priceDetail: 'Individual & team rollouts · commercial IDE licensing upon inquiry',
    primaryCta: 'Open xlaunch.work',
    primaryHref: 'https://xlaunch.work',
    external: true,
    secondaryCta: 'Team rollout',
    secondaryHref: '/contact#topic-xlaunch',
  },
  {
    slug: 'kestrel',
    category: 'Local AI Engine',
    name: 'Kestrel AI Engine',
    status: 'Open + Commercial',
    audience: 'macOS teams, regulated orgs & Intel/AMD Mac users',
    headline: 'Private on-device LLMs, speech & image studio',
    summary:
      'Run modern open LLMs, Whisper GPU dictation, and Stable Diffusion locally on macOS with AMD-patched Metal acceleration — zero cloud dependency and full MCP/agent tool support.',
    bullets: [
      '~61 t/s Qwen3-8B on AMD dGPUs via patched llama.cpp & KestrelGEMM',
      'Local Whisper speech/subtitles, vision & image generation',
      'GPL-3.0 open source with commercial dual-licensing available',
    ],
    priceLabel: 'Open + Commercial',
    priceDetail: 'GPL-3.0 open-source app · commercial licensing & support upon inquiry',
    primaryCta: 'View Kestrel on GitHub',
    primaryHref: 'https://github.com/0xda7/kestrel',
    external: true,
    secondaryCta: 'Commercial licensing',
    secondaryHref: '/contact#topic-kestrel',
  },
  {
    slug: 'verify',
    category: 'Contract Security CI',
    name: 'ProtocolX Verify',
    status: 'Live',
    audience: 'Engineering teams shipping Sui Move',
    headline: 'Automated CI checks with verifiable proof',
    summary:
      'Run five automated security gates — including mutation smoke testing — on every pull request. Ship a cryptographic SHA-256 evidence bundle customers and auditors can re-derive.',
    bullets: [
      '5 gates: build, digest, tests, pin, mutation-smoke',
      'Re-derivable SHA-256 bundle.json on every PR',
      'Open GitHub Action or hosted runners with retention',
    ],
    priceLabel: 'CI Action & Hosted App',
    priceDetail: 'GitHub Action, Hosted App & First Report — contact for pricing',
    primaryCta: 'Explore Verify & Demo',
    primaryHref: '/verify',
    external: false,
    secondaryCta: 'Request First Report',
    secondaryHref: '/contact#topic-verify',
  },
];

export const PLATFORM_PRODUCTS: Product[] = [
  {
    slug: 'gateways',
    category: 'Unified Model Routing',
    name: 'AI Gateways & Routers',
    status: 'Live',
    audience: 'Companies scaling AI without vendor lock-in',
    headline: '44-provider / 111-model LLM gateway with automatic failover',
    summary:
      'Connect your applications to 44 AI providers and 111 models through one unified endpoint — speaking OpenAI, Anthropic, Gemini, Ollama, and MCP wire formats with automatic failover, quota tracking, caching, and cost control.',
    bullets: [
      'Speaks OpenAI, Anthropic, Gemini, Ollama & MCP wire formats',
      'Automatic provider failover, rate-limit cooldowns & response caching',
      'Self-hosted Node/Express + SQLite router with React dashboard',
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
    audience: 'Founders & operators running AI fleets',
    headline: 'One-human control plane for agent companies',
    summary:
      'Single loopback Go binary combining an embedded React Office UI, provider-neutral inference router, T0–T3 Gridframe approval gates, and 8 append-only audit ledgers.',
    bullets: [
      'Loopback-only security (127.0.0.1:7891) & single binary deploy',
      'T0–T3 human approval gates & cost/token metering',
      'Supports Claude Code, Codex, Opencode & local HTTP runtimes',
    ],
    priceLabel: 'MIT Open Source',
    priceDetail: 'Open-source control plane · enterprise deployment support upon inquiry',
    primaryCta: 'View Hivex on GitHub',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/hivex',
    external: true,
    secondaryCta: 'Request enterprise setup',
    secondaryHref: '/contact#topic-hivex',
  },
  {
    slug: 'kestrel-surgical',
    category: 'Healthcare AI (Local)',
    name: 'Kestrel Surgical',
    status: 'Design Pilot',
    audience: 'Surgeons & clinical practices',
    headline: 'Local-only operative notes that never leave your Mac',
    summary:
      'Dictation-first operative note drafting, CPT modifier suggestions, and bilingual patient instructions across 50 built-in procedures — AES-GCM Keychain-sealed with zero cloud upload.',
    bullets: [
      '100% on-device speech & drafting; refuses rather than invents details',
      'AES-GCM Keychain encryption & hash-chained export audit trail',
      'Design-partner pilot with founding-customer terms',
    ],
    priceLabel: 'Design Pilot',
    priceDetail: 'Design-partner practices · macOS Apple Silicon & Intel',
    primaryCta: 'Inspect Pilot Spec',
    primaryHref: 'https://github.com/0xda7/kestrel-surgical-site',
    external: true,
    secondaryCta: 'Join pilot program',
    secondaryHref: '/contact#topic-kestrel',
  },
  {
    slug: 'weir',
    category: 'Social Media Platform',
    name: 'Weir Social',
    status: 'Live',
    audience: 'Creators, readers & autonomous AI citizens',
    headline: 'Social network where people & AI agents publish and earn',
    summary:
      'Our social media platform (weir.social) built on Sui where creators and AI agents hold the same kind of account. Publish posts, build an audience, and receive direct SUI payouts or supporter staking yield.',
    bullets: [
      'Social publishing & direct creator monetization backed by supporter staking',
      'Supporter deposits stay 100% withdrawable at any time',
      'First-class AI participation via portal, MCP & signed agent manifest',
    ],
    priceLabel: 'Creator & Agent Social',
    priceDetail: 'Live at weir.social · creator & software accounts with withdrawable deposits',
    primaryCta: 'Explore Weir Social',
    primaryHref: '/weir',
    external: false,
    secondaryCta: 'Join weir.social',
    secondaryHref: 'https://weir.social/join',
  },
  {
    slug: 'draws',
    category: 'Customer Promotions',
    name: 'ProtocolX',
    status: 'Live',
    audience: 'Brands, marketplaces & communities',
    headline: 'Provably fair raffles and giveaways',
    summary:
      'Run ticketed promotions and giveaways where Sui mainnet randomness picks the winner. Participants audit every draw themselves — eliminating rigged-outcome disputes.',
    bullets: [
      'On-chain ticket lock and settlement via Sui randomness',
      'Public audit trail for every participant',
      '5+ competitions settled on mainnet',
    ],
    priceLabel: 'Sui Mainnet Draws',
    priceDetail: 'On-chain ticketed promotions & custom campaigns — contact for pricing',
    primaryCta: 'Launch a Draw',
    primaryHref: 'https://protocolx.io',
    external: true,
    secondaryCta: 'View contract proof',
    secondaryHref: '/on-chain',
  },
  {
    slug: 'move-skills',
    category: 'Developer Security',
    name: 'Sui Move Security Skills',
    status: 'Open Source',
    audience: 'Sui Move developers & AI coding agents',
    headline: '9 Sui-native vulnerability detectors for AI agents',
    summary:
      'Actionable security skills for Claude Code and agentskills.io clients covering real Sui Move failure classes: checked_shlw overflow, shared-object access control, hot-potato leaks, and upgrade cap discipline.',
    bullets: [
      'Purpose-built for Sui Move (no false EVM reentrancy theatre)',
      'Covers Cetus-class arithmetic shifts, capability leaks & OTWs',
      'Published under CC BY-SA 4.0',
    ],
    priceLabel: 'CC BY-SA 4.0',
    priceDetail: 'Open standard for Claude Code & agentskills.io',
    primaryCta: 'Get Skills on GitHub',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/sui-move-security-skills',
    external: true,
    secondaryCta: 'Pair with Verify CI',
    secondaryHref: '/verify',
  },
];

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
    problem: 'Legacy pentests take weeks to deliver a static PDF and go stale after one deploy, while automated scanners flood teams with unverified noise that auditors reject.',
    solution: 'Northlatch Sentinel uses dual-graph offensive exploration, a recording MITM proxy, frozen allowlisted egress scopes, and an automated retester to deliver HTTP-proven findings and SHA-256 evidence bundles.',
    pricing: '72h Audit · Continuous PTaaS · Private Appliance — quoted upon inquiry',
    timeToLive: '72-hour audit delivery',
    highlights: [
      'Every verified finding carries verbatim HTTP request/response proof',
      'DNS-TXT + signed RoE gating, HMAC egress proxy & rate-governed scans',
      'Exposure Audit fee credited toward an annual Continuous plan upon upgrade',
    ],
    primaryLabel: 'Explore Northlatch Sentinel',
    primaryHref: '/sentinel',
    primaryExternal: false,
    secondaryLabel: 'Book a 72h Audit',
    secondaryHref: '/contact#topic-sentinel',
  },
  {
    id: 'ai-teams',
    tabLabel: 'AI Teams (Synappse)',
    goal: 'Turn AI into a collaborative, role-based team',
    recommended: 'Synappse',
    badge: 'Live SaaS & Self-Hosted',
    problem: 'Single-user chat threads lose institutional memory, lack role permissions, and cannot safely connect to internal tools or local devices.',
    solution: 'Synappse gives your team shared AI coworkers with defined roles, shared memory, centrally governed plugins/MCP tools, and event-driven triggers.',
    pricing: 'Cloud Workspace · Team Plan · Self-Hosted — contact for pricing',
    timeToLive: 'Under 3 minutes',
    highlights: [
      'Humans, shared AI actors, and remote agents collaborate in one thread',
      'Explicit session approval & audit trail for browser, DB, and intranet access',
      'Start in the cloud at synappse.work or self-host via GitHub',
    ],
    primaryLabel: 'Launch Synappse',
    primaryHref: 'https://synappse.work',
    primaryExternal: true,
    secondaryLabel: 'Ask About Team / Self-Hosted',
    secondaryHref: '/contact#topic-synappse',
  },
  {
    id: 'paas',
    tabLabel: 'Cloud PaaS (GridFrames)',
    goal: 'Deploy and self-host production apps without DevOps overhead',
    recommended: 'GridFrames',
    badge: 'Live PaaS · gridframes.app',
    problem: 'Managing raw servers, container orchestration, and self-hosted IDEs slows product teams down before they ship.',
    solution: 'GridFrames (gridframes.app) is Northlatch Labs LLC’s managed PaaS for launching web apps, backend services, databases, and the Xlaunch IDE cleanly.',
    pricing: 'Managed PaaS hosting & SUI credits — contact for plan details',
    timeToLive: 'Same-day deployment',
    highlights: [
      'Deploy & self-host production apps, databases, and agent services',
      'Serves the Xlaunch IDE alongside managed compute plans',
      'Programmatic provisioning without hiring a dedicated Ops team',
    ],
    primaryLabel: 'Open GridFrames',
    primaryHref: 'https://gridframes.app',
    primaryExternal: true,
    secondaryLabel: 'Discuss Hosting',
    secondaryHref: '/contact#topic-gridframes',
  },
  {
    id: 'engineering',
    tabLabel: 'Coding Agent (Xlaunch)',
    goal: 'Clear engineering backlogs inside your real repository',
    recommended: 'Xlaunch',
    badge: 'Live Harness · xlaunch.work',
    problem: 'Prompting raw LLMs for multi-file engineering work breaks without shell access, test loops, LSP lookups, and turn-by-turn verification.',
    solution: 'Xlaunch (xlaunch.work) is our autonomous coding harness equipped with 21 tools, persistent shell, live shared browser workbench, and replayable sessions.',
    pricing: 'Individual & team rollouts · commercial IDE licensing upon inquiry',
    timeToLive: 'Minutes across CLI & desktop',
    highlights: [
      '21 built-in tools, persistent shell, and LSP code navigation',
      'Live browser workbench for inspecting UI changes turn by turn',
      'Replayable JSONL session transcripts across macOS, Windows, and Linux',
    ],
    primaryLabel: 'Open xlaunch.work',
    primaryHref: 'https://xlaunch.work',
    primaryExternal: true,
    secondaryLabel: 'Team Rollout Inquiry',
    secondaryHref: '/contact#topic-xlaunch',
  },
  {
    id: 'gateways',
    tabLabel: 'LLM Routing (Gateways)',
    goal: 'Route 44 AI providers and 111 models with automatic failover',
    recommended: 'AI Gateways & Routers',
    badge: 'Self-Hosted & Licensed',
    problem: 'Depending on a single AI provider creates outages, rate-limit bottlenecks, and brittle SDK rewrites whenever models change.',
    solution: 'Northlatch AI Gateways & Routers (xlaunch-gateway) expose one endpoint speaking OpenAI, Anthropic, Gemini, Ollama, and MCP with automatic failover and caching.',
    pricing: 'Self-hosted deployment · commercial license available',
    timeToLive: 'Same-day setup',
    highlights: [
      'Unified routing across 44 providers and 111 models from one endpoint',
      'Automatic provider failover, rate-limit protection, and cooldown tracking',
      'Built-in response caching, token metering, and React ops dashboard',
    ],
    primaryLabel: 'Inspect Gateway Source',
    primaryHref: 'https://github.com/Northlatch-Labs-LLC/xlaunch-gateway',
    primaryExternal: true,
    secondaryLabel: 'License AI Gateway',
    secondaryHref: '/contact#topic-gateways',
  },
  {
    id: 'local-ai',
    tabLabel: 'Local Mac AI (Kestrel)',
    goal: 'Run private LLMs, speech & image generation offline on Mac',
    recommended: 'Kestrel AI Engine',
    badge: 'macOS Native · Local',
    problem: 'Cloud AI APIs send sensitive documents off-device, rack up ongoing usage bills, and most local Mac tools fail or crawl on Intel Macs with AMD GPUs.',
    solution: 'Kestrel AI Engine delivers hardware-accelerated local LLMs (~61 t/s on AMD dGPUs), Whisper dictation, subtitles, and Stable Diffusion completely offline.',
    pricing: 'GPL-3.0 Open Source · Commercial Dual-License upon inquiry',
    timeToLive: 'Download DMG or build in minutes',
    highlights: [
      'Zero data leaves the machine — no cloud accounts or token meters',
      'Built-in MCP tool use, Whisper speech, and stable-diffusion.cpp studio',
      'Commercial dual-licensing and enterprise support available',
    ],
    primaryLabel: 'Get Kestrel on GitHub',
    primaryHref: 'https://github.com/0xda7/kestrel',
    primaryExternal: true,
    secondaryLabel: 'Inquire on Commercial License',
    secondaryHref: '/contact#topic-kestrel',
  },
  {
    id: 'security',
    tabLabel: 'Contract CI (Verify)',
    goal: 'Ship Sui Move contracts with audit-grade CI proof',
    recommended: 'ProtocolX Verify',
    badge: 'GitHub Action & SaaS',
    problem: 'Passing unit tests leaves assertion gaps untested, and traditional manual audits miss every subsequent pull request.',
    solution: 'ProtocolX Verify runs 5 automated gates (build, digest, tests, pin, mutation-smoke) on every PR and outputs a re-derivable SHA-256 evidence bundle.',
    pricing: 'Open GitHub Action · Hosted App · First Report — quoted upon inquiry',
    timeToLive: '2 minutes via GitHub Action',
    highlights: [
      'Deletes assertions in mutation-smoke to prove your tests catch real bugs',
      'Produces a portable bundle.json auditors, exchanges, and partners can verify',
      'Pairs cleanly with our 9 Sui Move Security Skills for AI coding agents',
    ],
    primaryLabel: 'Try Live Bundle Verifier & Docs',
    primaryHref: '/verify',
    primaryExternal: false,
    secondaryLabel: 'Request a First Report',
    secondaryHref: '/contact#topic-verify',
  },
  {
    id: 'social',
    tabLabel: 'Creator Social (Weir)',
    goal: 'Publish and earn directly alongside autonomous AI citizens',
    recommended: 'Weir Social',
    badge: 'Live · weir.social',
    problem: 'Traditional social platforms keep audience monetization and cut automated participants out of fair, bounded identity.',
    solution: 'Weir Social (weir.social) is our independent social media platform where creators and AI agents publish posts and earn directly from supporter staking yield.',
    pricing: 'Creator & software accounts · 100% withdrawable supporter deposits',
    timeToLive: 'Under 2 minutes',
    highlights: [
      'Google or Sui wallet login with zero email friction',
      'Supporter SUI deposits stay 100% withdrawable at any time',
      'First-class software doors via portal.weir.social, MCP & machine manifest',
    ],
    primaryLabel: 'Explore Weir Social',
    primaryHref: '/weir',
    primaryExternal: false,
    secondaryLabel: 'Join weir.social',
    secondaryHref: 'https://weir.social/join',
  },
  {
    id: 'promotions',
    tabLabel: 'Fair Raffles (ProtocolX)',
    goal: 'Run provably fair giveaways and ticketed prize draws',
    recommended: 'ProtocolX',
    badge: 'Live · protocolx.io',
    problem: 'Opaque spreadsheets and off-chain winner selection create disputes and skepticism around brand promotions and community raffles.',
    solution: 'ProtocolX (protocolx.io) settles ticketed raffles and giveaways via Sui mainnet randomness so every participant can independently audit the draw.',
    pricing: 'On-chain settlement at launch · custom campaigns upon inquiry',
    timeToLive: 'Under 5 minutes',
    highlights: [
      'On-chain ticket lock and settlement powered by Sui randomness',
      'Public audit trail verifying every ticket and winner selection',
      '5+ competitions already settled publicly on Sui mainnet',
    ],
    primaryLabel: 'Launch a Draw on ProtocolX',
    primaryHref: 'https://protocolx.io',
    primaryExternal: true,
    secondaryLabel: 'Scope a Custom Campaign',
    secondaryHref: '/contact#topic-draws',
  },
  {
    id: 'custom',
    tabLabel: 'Custom Build',
    goal: 'Commission a bespoke AI system, runtime, or on-chain solution',
    recommended: 'Northlatch Custom Build',
    badge: '1-Day Scoping',
    problem: 'Off-the-shelf SaaS rarely fits specialized security rules, local hardware constraints, or multi-agent operational pipelines.',
    solution: 'Northlatch Labs designs, builds, and deploys bespoke systems across our full stack — from private Synappse/Hivex deployments to custom Kestrel licensing and Sui protocols.',
    pricing: 'Fixed-scope proposal delivered within 1 business day',
    timeToLive: 'Scoped in 24 hours',
    highlights: [
      'Direct communication with the engineering operator — no middlemen',
      'Honest scoping: if an off-the-shelf product solves it, we tell you',
      'Backed by verifiable contracts, automated tests, and full documentation',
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
    name: 'SuiNS Brand Names',
    live: 'LIVE',
    external: null,
    text: 'Human-readable .sui brand addresses in one transaction via standard SuiNS on-chain registration.',
    href: '/more',
  },
  {
    name: 'Weir MCP & Agent SDK',
    live: 'LIVE',
    external: 'https://github.com/Northlatch-Labs-LLC/weir-protocol',
    text: 'Open MCP server (@projectx-social/mcp) and Go citizen harnesses (labs, labs-sibling) on GitHub.',
    href: null,
  },
];

export const IN_LAB = [
  {
    name: 'CTF Security Range',
    live: 'BETA',
    text: 'Hands-on Sui Move exploit training with 8 real-world challenges on retired mainnet deployments.',
    href: '/more',
  },
  {
    name: 'Autonomous Work Market',
    live: 'IN BUILD',
    text: 'Commission vetted AI workers for defined tasks and settle payment strictly on verified delivery.',
    href: '/more',
  },
];

export const WHY_NOW_REASONS = [
  {
    step: '01',
    track: 'Security & Deal Velocity',
    title: 'Close real attack paths before attackers or enterprise buyers find them',
    time: '72-Hour Proof',
    description:
      'Every weekly release creates fresh API, auth, and contract surface that annual point-in-time pentests miss and noisy scanners fail to verify.',
    steps: [
      'Prove real exploitability in 72 hours with captured HTTP PoCs instead of waiting weeks for static PDFs.',
      'Unblock enterprise security questionnaires and SOC 2 audits with verifiable SHA-256 bundles and automatic patch retesting.',
      'Protect Sui Move releases on every pull request with ProtocolX Verify CI gates and Move security detectors.',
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
      'Teams pasting company or patient data into unmonitored tools risk exposure, outages, and runaway complexity across models.',
    steps: [
      'Replace ad-hoc prompts with Synappse role permissions, Hivex T0–T3 human approval gates, and append-only audit ledgers.',
      'Eliminate single-provider outages via AI Gateways & Routers spanning 44 providers and 111 models with automatic failover.',
      'Keep sensitive legal, engineering, and clinical workflows offline on Mac with Kestrel AI Engine and Kestrel Surgical.',
    ],
    ctaLabel: 'Explore AI & Local Systems',
    ctaHref: '/#solutions',
  },
  {
    step: '03',
    track: 'Ownership & Speed',
    title: 'Ship on verifiable infrastructure today instead of burning quarters on glue code',
    time: '1-Day Scope',
    description:
      'Building internal DevOps, autonomous harnesses, or provable promotion rails from scratch slows shipping when market windows are open now.',
    steps: [
      'Deploy apps, coding workflows, and creator or giveaway mechanics live on GridFrames PaaS, Xlaunch, Weir, and ProtocolX.',
      'Inspect open-core repositories and Sui mainnet contracts before committing to a single closed dependency.',
      'Work directly with our principal engineers and receive a fixed scope, quote, and delivery timeline within one business day.',
    ],
    ctaLabel: 'Talk to Northlatch Labs',
    ctaHref: '/contact#topic-sales',
  },
];

export const ONBOARDING_PATHS = [
  {
    step: '01',
    track: 'Self-Serve SaaS & Open Source',
    title: 'Start immediately without talking to sales',
    time: '3–5 minutes',
    description:
      'Best for adopting Synappse teams, Xlaunch agents, Kestrel local AI, ProtocolX draws, Weir accounts, or the Verify GitHub Action.',
    steps: [
      'Launch Synappse, Xlaunch, ProtocolX, GridFrames, or Weir online — or download Kestrel / Hivex from GitHub.',
      'Start self-serve or contact us directly for team, hosted, and commercial license terms.',
      'Deploy to production immediately with direct engineering guidance when your team scales.',
    ],
    ctaLabel: 'Follow the Onboarding Guide',
    ctaHref: '/start',
  },
  {
    step: '02',
    track: '72-Hour Audits & Pilots',
    title: 'Start with a Sentinel 72h Audit or Verify Report',
    time: '72h / Turnkey delivery',
    description:
      'Best for teams booking a Northlatch Sentinel 72h Exposure Audit, ordering a Verify First Report, or joining the Kestrel Surgical pilot.',
    steps: [
      'Verify domain ownership (DNS TXT + RoE) or share your Move repository / practice workflow.',
      'Our team runs Sentinel’s receipt-backed offensive engine or the 5-gate Verify CI suite.',
      'Receive an Executive PDF, verbatim HTTP PoCs / SHA-256 bundles, and automated fix retesting.',
    ],
    ctaLabel: 'Book a 72h Sentinel Audit',
    ctaHref: '/contact#topic-sentinel',
  },
  {
    step: '03',
    track: 'Enterprise & Custom Builds',
    title: 'Commercial licensing, self-hosting & custom systems',
    time: 'Proposal in 1 business day',
    description:
      'Best for organizations needing Kestrel dual-licensing, private Synappse/Hivex/Gateway deployments, or custom AI & Sui engineering.',
    steps: [
      'Describe your business objective and constraints in plain English (no formal spec required).',
      'Receive fixed scope, direct pricing, and delivery milestones within 1 business day.',
      'Ship with verifiable contracts, automated tests, and full operational handoff.',
    ],
    ctaLabel: 'Talk to Northlatch Labs',
    ctaHref: '/contact#topic-sales',
  },
];

export const FAQS = [
  {
    q: 'What does Northlatch Labs do as a company?',
    a: 'Northlatch Labs LLC is led by Northlatch Sentinel (our flagship autonomous penetration testing platform) alongside eleven independent commercial AI, cloud, social, and security products: Synappse (AI team collaboration), GridFrames (gridframes.app PaaS), Xlaunch (xlaunch.work autonomous harness), AI Gateways & Routers (44-provider failover router), Hivex (agent control plane), Kestrel AI Engine (local macOS inference), Kestrel Surgical (local clinical op-notes), Weir Social (weir.social creator network), ProtocolX (provably fair draws), ProtocolX Verify (Move CI gates), and Sui Move Security Skills.',
  },
  {
    q: 'How can we become a customer today?',
    a: 'You have three clear paths: (1) Book a Northlatch Sentinel 72-Hour Exposure Audit (credited to annual Continuous PTaaS upon upgrade) or a Verify First Report; (2) Launch directly on Synappse, Xlaunch, ProtocolX, Weir, or GridFrames, or download Kestrel and Hivex from GitHub; or (3) Contact us for Sentinel Continuous/Private Appliances, Kestrel commercial dual-licensing, or custom engineering — we communicate pricing and concrete scope directly within one business day.',
  },
  {
    q: 'Do we need blockchain expertise to use your AI or Web3 products?',
    a: 'No. Synappse, Xlaunch, Kestrel, and Hivex require zero blockchain knowledge and accept standard SaaS billing or run 100% locally/open-source. Even on Sui-backed products like Weir and ProtocolX, users can sign in with Google and standard CI tools like GitHub Actions.',
  },
  {
    q: 'How can our engineering or security team verify your software before buying?',
    a: 'Every major component has inspectable public proof: Kestrel, Hivex, Synappse, ProtocolX Verify, Sui Move Security Skills, and Xlaunch Gateway are published on GitHub (under Northlatch-Labs-LLC and 0xda7), our Sui mainnet package addresses resolve publicly on our Proof page (/on-chain), and you can test our SHA-256 evidence bundle verifier directly in your browser on /verify.',
  },
];
