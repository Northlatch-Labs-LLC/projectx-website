# Northlatch Labs LLC — Corporate Web Platform

Official web platform for **Northlatch Labs LLC** (Wyoming LLC · Filing ID `2026-002064040`), serving our corporate cybersecurity & applied engineering storefront at **https://northlatch.tech** and our architectural engineering brief at **https://projectxprotocol.dev**.

## Focus Areas

1. **Northlatch Sentinel** — Receipt-backed autonomous penetration testing, captured HTTP PoC evidence, strict egress governance, and automated patch retesting.
2. **ProtocolX Verify** — Five automated CI verification gates for Sui Move repositories generating reproducible SHA-256 evidence bundles.
3. **AI Gateways & Routers** — Unified multi-provider failover routing across LLM endpoints with quota controls and caching.
4. **Hivex Control Plane** — Loopback Go runtime providing T0–T3 approval gates and append-only audit ledgers for agent workflows.
5. **Synappse** — Governed enterprise AI team workspaces with shared memory and workspace-scoped permissions.
6. **GridFrames & Private Inference** — Managed application hosting and local offline inference engineering.

## Architecture

- **`webapp/`** — Static Astro application built to `webapp/dist/` and deployed to **https://northlatch.tech** via `vercel.json` with self-hosted `Geist`, `Geist Mono`, and `Instrument Serif` `.woff2` fonts and strict `Content-Security-Policy` headers (`script-src 'self'`, `font-src 'self'`).
- **`dev-site/`** — Standalone engineering showcase built with vanilla HTML, CSS, and JavaScript, deployed as its own Vercel project at **https://projectxprotocol.dev** with `dev-site/vercel.json`.
- **`api/contact.js`** — First-party serverless contact endpoint (`POST /api/contact`) validating payloads and forwarding inquiries through Resend to `hello@projectxprotocol.dev`.
- **`webapp/public/js/canon.js`** — Client-side SHA-256 evidence bundle verifier executing strictly in the browser.
- **`webapp/scripts/gen-llms.mjs`** — Postbuild generator creating `webapp/dist/llms.txt` and `webapp/dist/llms-full.txt` directly from shipped HTML.

## Verification

Run the complete local verification suite before committing or deploying:

```bash
bash scripts/check.sh
```

**Proprietary — no license is granted.** No right to use, copy, modify, merge, publish, distribute, sublicense, or sell any code or assets in this repository is granted except where explicitly permitted under separate written agreement with Northlatch Labs LLC.
