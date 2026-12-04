#!/usr/bin/env node
// Copyright (c) 2026 Northlatch Labs LLC. All rights reserved.
/**
 * Generate webapp/dist/llms.txt and webapp/dist/llms-full.txt from the built HTML.
 *
 * Runs as the package.json postbuild step, so the corpus can never go stale: it is
 * regenerated from the exact HTML that shipped, every build.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, '..', 'dist');

const PAGES = readdirSync(DIST)
  .filter((f) => f.endsWith('.html'))
  .sort();

if (PAGES.length === 0) {
  console.error('gen-llms: no HTML files found in webapp/dist — run the build first');
  process.exit(1);
}

/** Strip script/style blocks, then tags, then collapse whitespace. */
function textOf(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi, (m, tag, body) => '\n\n' + '#'.repeat(Number(tag[1])) + ' ' + plain(body) + '\n\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<(p|div|section|article|tr|table|ul|ol|blockquote|dl|dt|dd|figure|figcaption)[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;|&#39;/g, "'")
    .replace(/&middot;/g, '·')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '…')
    .replace(/&#8599;/g, '↗')
    .replace(/&rarr;/g, '→')
    .replace(/&#9656;/g, '▸')
    .replace(/&[a-z]+;/gi, ' ')
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function plain(s) {
  return s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function route(file) {
  return file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, '');
}

// ---- llms-full.txt: the whole corpus, one section per page ------------------
let out = '';
for (const file of PAGES) {
  const html = readFileSync(join(DIST, file), 'utf8');
  const title = plain((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || file);
  const body = textOf(html);
  out += `\n\n<!-- ${route(file)} -->\n\n# ${title}\n\n${body}\n`;
}

const header =
`# northlatch.tech — full text

The complete text of https://northlatch.tech, one section per page, generated from
the shipped HTML by webapp/scripts/gen-llms.mjs at build time. The curated index is
llms.txt. Addresses, prices and status labels here are the ones the pages themselves
carry; nothing in this file overrides the page it came from.
`;

writeFileSync(join(DIST, 'llms-full.txt'), header + out);
console.log(`llms-full.txt written: ${PAGES.length} pages, ${header.length + out.length} bytes`);

// ---- llms.txt: the curated index -------------------------------------------
const has = (r) => PAGES.includes(r === '/' ? 'index.html' : r.replace(/^\//, '') + '.html');

const lines = [];
lines.push('# Northlatch Labs LLC');
lines.push('');
lines.push('> Cybersecurity & Applied AI Engineering — Wyoming LLC (Filing ID 2026-002064040).');
lines.push('> Northlatch Labs LLC builds and operates receipt-backed autonomous penetration testing');
lines.push('> (Northlatch Sentinel), automated CI verification (ProtocolX Verify), multi-provider');
lines.push('> LLM routing (AI Gateways & Routers), loopback agent governance (Hivex), role-governed');
lines.push('> AI workspaces (Synappse), and isolated deployment infrastructure (GridFrames).');
lines.push('');
lines.push('Properties: [northlatch.tech/sentinel](https://northlatch.tech/sentinel) · [northlatch.tech/verify](https://northlatch.tech/verify) · [gridframes.app](https://gridframes.app) · [synappse.work](https://synappse.work) · [github.com/Northlatch-Labs-LLC](https://github.com/Northlatch-Labs-LLC)');
lines.push('');
if (has('/')) lines.push('- [Home](https://northlatch.tech/): Corporate overview, interactive solution finder, 6 core capabilities, and procurement readiness (commercial pricing quoted upon inquiry).');
if (has('/start')) lines.push('- [How to Start](https://northlatch.tech/start): Onboarding playbooks, mutual NDA/W-9/RoE workflow, and setup across all 6 core systems.');
lines.push('');
lines.push('## Core Capabilities');
lines.push('');
if (has('/sentinel')) lines.push('- [Northlatch Sentinel](https://northlatch.tech/sentinel): Flagship autonomous penetration testing platform with dual-graph reasoning, HTTP PoC receipts, frozen egress controls, and automated fix retesting (72h Exposure Audit, Continuous PTaaS, Private Appliance — contact for pricing).');
if (has('/verify')) lines.push('- [ProtocolX Verify](https://northlatch.tech/verify): Five automated CI security gates for Sui Move contracts producing re-derivable SHA-256 evidence bundles (GitHub Action, Hosted App, First Report).');
lines.push('- [AI Gateways & Routers](https://github.com/Northlatch-Labs-LLC/xlaunch-gateway): 44-provider / 111-model failover API router speaking OpenAI, Anthropic, Gemini, Ollama, and MCP.');
lines.push('- [Hivex](https://github.com/Northlatch-Labs-LLC/hivex): Loopback Go control plane with T0–T3 approval gates and append-only audit ledgers (MIT).');
lines.push('- [Synappse](https://synappse.work): Governed AI team workspace runtime with role boundaries, shared memory, and plugin authorization.');
lines.push('- [GridFrames & Private AI](https://gridframes.app): Isolated single-tenant PaaS hosting and air-gapped local macOS Metal inference.');
if (has('/more')) lines.push('- [Open-Source Security & Engineering](https://northlatch.tech/more): Public GitHub repositories and Sui Move Security Skills vulnerability detectors.');
lines.push('');
lines.push('## Verification & Governance');
lines.push('');
if (has('/on-chain')) lines.push('- [Verification & Proof](https://northlatch.tech/on-chain): Reproducible ProtocolX Verify CI gate scripts and historical mainnet registry.');
if (has('/contact')) lines.push('- [Contact Sales & Engineering](https://northlatch.tech/contact): Corporate scoping, W-9/NDA/RoE requests, and sales inquiries (1-business-day response).');
if (has('/security')) lines.push('- [Security Policy](https://northlatch.tech/security): Vulnerability disclosure policy, authorized scope, safe harbor, and bounty rewards.');
if (has('/privacy')) lines.push('- [Privacy Policy](https://northlatch.tech/privacy): Data handling, first-party contact form processing via Resend, and cookie-free storage details.');
if (has('/terms')) lines.push('- [Terms of Service](https://northlatch.tech/terms): Terms governing services, CLIs, and software libraries.');
if (has('/disclaimer')) lines.push('- [Disclaimer](https://northlatch.tech/disclaimer): Disclaimers on automated verification, third-party networks, and advisory limits.');
if (has('/trademarks')) lines.push('- [Trademarks](https://northlatch.tech/trademarks): Protected marks and usage guidelines.');
lines.push('');
lines.push('## Machine Surface');
lines.push('');
lines.push('- [Full text](https://northlatch.tech/llms-full.txt): Complete plain-text corpus generated from shipped HTML.');
lines.push('- [Sitemap](https://northlatch.tech/sitemap-index.xml): XML sitemap of all routes.');
lines.push('- [Security contact](https://northlatch.tech/.well-known/security.txt): RFC 9116 security.txt.');
lines.push('- [Agent card](https://northlatch.tech/.well-known/agent-card.json): Northlatch Labs LLC capability metadata.');
lines.push('');

writeFileSync(join(DIST, 'llms.txt'), lines.join('\n'));
console.log(`llms.txt written: ${lines.length} lines`);

// ---- route-set check: the index names no page that failed to build ----------
const llms = lines.join('\n');
const listed = [...llms.matchAll(/\bhttps:\/\/northlatch\.tech(\/[a-z0-9.\-/]*)?\b/g)]
  .map((m) => m[1] || '/')
  .map((r) => r.replace(/\/$/, '') || '/');
const actual = new Set(PAGES.map(route));
const isFileUrl = (r) => /^\/(llms-full\.txt|sitemap-index\.xml|robots\.txt|llms\.txt|install\.sh)$/.test(r) || r.startsWith('/.well-known/');
const missing = [...actual].filter((r) => !listed.includes(r) && r !== '/404');
const phantom = listed.filter((r) => !isFileUrl(r) && !actual.has(r) && r !== '/');
if (missing.length > 0) console.error(`llms.txt missing routes: ${missing.join(', ')}`);
if (phantom.length > 0) console.error(`llms.txt lists routes that do not exist: ${phantom.join(', ')}`);
if (missing.length || phantom.length) process.exit(1);
console.log('llms.txt route check: ok');

if (!existsSync(join(DIST, 'market.html'))) {
  console.log('note: market.html not in dist — market intentionally absent from llms.txt index');
}
