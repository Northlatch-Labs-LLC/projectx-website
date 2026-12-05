// The contact form's first-party endpoint. A Vercel Node function: validate here,
// send here, hold the honeypot here. No third-party form service sits in the middle.
//
// Transport is Resend (already the processor this site discloses), called with plain
// fetch — the repo has no package.json and nothing else needs one.
//
// Unauthenticated form relays are spam magnets, so every POST must present the
// challenge issued by GET /api/contact/challenge (see that file for the token
// format and the IP trust model): the HMAC must verify against this caller's
// IP and the token must be at most 15 minutes old. On top of that sit two
// more optional layers, in order:
//   - a best-effort per-instance burst cap (5 successful sends per hour per
//     IP), and
//   - Cloudflare Turnstile, enforced only when TURNSTILE_SECRET_KEY is set;
//     while it is unset the check is skipped entirely, so enabling the captcha
//     is purely an operator action and deploys stay safe either way.
//
// Without RESEND_API_KEY set in the Vercel project, the function answers
//   503 {"error":"form transport not configured"}
// and the page says exactly that. It does not pretend to have sent anything.

const crypto = require("crypto");

const TO = "hello@projectxprotocol.dev";
const FROM = "Northlatch Labs site form <form@projectxprotocol.dev>";

// The challenge window. Must match the TTL documented in
// api/contact/challenge.js; the client refetches well before it expires.
const CHALLENGE_TTL_MS = 15 * 60 * 1000;

// Best-effort burst cap: 5 successful sends per hour per IP, tracked in this
// module's own Map. Serverless instances each hold their own Map and scale
// out, so this is per-instance and therefore only a second layer that blunts
// warm-instance bursts — the signed challenge above is what actually bounds
// the abuse.
const BURST_LIMIT = 5;
const BURST_WINDOW_MS = 60 * 60 * 1000;
const BURST_MAX_TRACKED_IPS = 5000;
const burstSends = new Map(); // caller ip -> timestamps of successful sends

// name, email, topic, message, plus the honeypot field. Nothing else is read.
const TOPICS = [
  "sentinel",
  "verify",
  "gateways",
  "hivex",
  "synappse",
  "gridframes",
  "sales",
  "security disclosure",
  "press",
];

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

// Same derivation as api/contact/challenge.js (kept in step there: two small
// files, deliberately, so this function stays single-file and zero-dependency).
function signingSecret() {
  if (process.env.CONTACT_CHALLENGE_SECRET) {
    return process.env.CONTACT_CHALLENGE_SECRET;
  }
  if (process.env.RESEND_API_KEY) {
    return crypto
      .createHash("sha256")
      .update("contact-challenge:v1:" + process.env.RESEND_API_KEY)
      .digest("hex");
  }
  return "";
}

// See the trust-model comment in api/contact/challenge.js.
function callerIp(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").trim();
  if (!xff) return "unknown";
  return xff.split(",")[0].trim() || "unknown";
}

// Timing-safe re-computation of the challenge HMAC. Returns false on any
// malformation, wrong IP binding, or staleness — with one shared refusal
// message so the response never says which check failed.
function challengeVerifies(payload, secret, ip) {
  const token = String(payload.challengeToken || "");
  const issuedAtMs = Number(payload.issuedAtMs);
  if (!token || !Number.isFinite(issuedAtMs)) return false;
  const dot = token.lastIndexOf(".");
  if (dot <= 0 || dot === token.length - 1) return false;
  const nonce = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  if (!/^[0-9a-f]{32}$/.test(mac)) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(ip + "|" + issuedAtMs + "|" + nonce)
    .digest("hex")
    .slice(0, 32);
  const given = Buffer.from(mac, "hex");
  const want = Buffer.from(expected, "hex");
  if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) return false;
  const age = Date.now() - issuedAtMs;
  return age >= 0 && age <= CHALLENGE_TTL_MS;
}

function burstAllows(ip, now) {
  const cutoff = now - BURST_WINDOW_MS;
  const stamps = (burstSends.get(ip) || []).filter((t) => t > cutoff);
  burstSends.set(ip, stamps);
  return stamps.length < BURST_LIMIT;
}

function recordSuccessfulSend(ip, now) {
  const stamps = burstSends.get(ip) || [];
  stamps.push(now);
  burstSends.set(ip, stamps);
  // Bound the Map so a spoofed-IP flood cannot grow it without end; Map
  // iterates in insertion order, so this drops the oldest addresses first.
  while (burstSends.size > BURST_MAX_TRACKED_IPS) {
    burstSends.delete(burstSends.keys().next().value);
  }
}

// Optional Turnstile. Unset TURNSTILE_SECRET_KEY means "no captcha": the call
// returns true and nothing is fetched. Set, the token the widget produced is
// verified server-side against Cloudflare's siteverify endpoint.
async function turnstileAccepts(token, ip) {
  const secret = String(process.env.TURNSTILE_SECRET_KEY || "").trim();
  if (!secret) return true;
  if (!token) return false;
  try {
    const verdict = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: secret, response: token, remoteip: ip }).toString(),
    });
    if (!verdict.ok) return false;
    const result = await verdict.json();
    return Boolean(result && result.success === true);
  } catch (e) {
    return false;
  }
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    json(res, 405, { error: "POST only" });
    return;
  }

  let payload;
  try {
    payload = req.body && typeof req.body === "object" ? req.body : JSON.parse(req.body || "{}");
  } catch (e) {
    json(res, 400, { error: "body is not JSON" });
    return;
  }

  // Honeypot. A filled field is a bot: answer 200 like a real send so the bot
  // learns nothing, store nothing, forward nothing.
  if (String(payload.company_alt || "").trim() !== "") {
    json(res, 200, { ok: true });
    return;
  }

  const name = String(payload.name || "").trim();
  const email = String(payload.email || "").trim();
  const topic = String(payload.topic || "").trim();
  const company = String(payload.company || "").trim();
  const message = String(payload.message || "").trim();

  const problems = [];
  if (name.length < 1 || name.length > 200) problems.push("name is missing or too long");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) problems.push("email does not look like an email");
  if (!TOPICS.includes(topic)) problems.push("topic is not one of the listed ones");
  if (message.length < 1 || message.length > 2000) problems.push("message is missing or over 2000 characters");
  if (company.length > 200) problems.push("company is too long");
  if (problems.length > 0) {
    json(res, 400, { error: problems.join("; ") });
    return;
  }

  if (!process.env.RESEND_API_KEY) {
    json(res, 503, { error: "form transport not configured" });
    return;
  }

  const ip = callerIp(req);
  const secret = signingSecret();
  if (!secret || !challengeVerifies(payload, secret, ip)) {
    json(res, 403, { error: "invalid challenge" });
    return;
  }

  const now = Date.now();
  if (!burstAllows(ip, now)) {
    json(res, 429, { error: "too many inquiries from your address — email hello@projectxprotocol.dev directly" });
    return;
  }

  if (!(await turnstileAccepts(payload.turnstileToken, ip))) {
    json(res, 403, { error: "captcha verification failed" });
    return;
  }

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const lines = [
    ["name", name],
    ["email", email],
    ["topic", topic],
    ...(company ? [["company", company]] : []),
  ];

  let sent;
  try {
    sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: "[northlatch.tech] " + topic + " — " + name,
        text:
          lines.map((p) => p[0] + ": " + p[1]).join("\n") +
          "\n\n" +
          message,
        html:
          "<p>" +
          lines.map((p) => "<b>" + esc(p[0]) + "</b>: " + esc(p[1])).join("<br>") +
          "</p><pre style='white-space:pre-wrap;font:inherit'>" +
          esc(message) +
          "</pre>",
      }),
    });
  } catch (e) {
    json(res, 502, { error: "could not reach the mail transport" });
    return;
  }

  if (!sent.ok) {
    json(res, 502, { error: "the mail transport refused the message" });
    return;
  }

  // Counted only after the transport accepted the message: the cap is on
  // successful sends, so transport failures never consume a visitor's quota.
  recordSuccessfulSend(ip, now);

  json(res, 200, { ok: true });
};
