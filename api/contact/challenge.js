// Issues the short-lived challenge the contact form must present. GET only.
// A Vercel Node function, zero dependencies, same shape as api/contact.js.
//
// The token is a stateless capability: a random nonce plus an HMAC over the
// caller's IP and the issue time. The server keeps no state; api/contact.js
// recomputes the HMAC and refuses a token that is older than 15 minutes or was
// minted for a different IP, so tokens cannot be pooled, replayed from another
// address, or minted without the secret.
//
//   challengeToken = base64url(nonce(12 bytes))
//                    + "."
//                    + HMAC-SHA256(secret, ip + "|" + issuedAtMs + "|" + nonce)
//                      truncated to 32 hex characters
//
// The signing secret is CONTACT_CHALLENGE_SECRET. When it is not set, a key is
// derived from RESEND_API_KEY instead: both are operator-set Vercel secrets,
// and api/contact.js refuses to send anything at all without RESEND_API_KEY
// (503 "form transport not configured"), so the derived key never guards a
// live transport with anything weaker than the secret the operator chose. If
// NEITHER variable is set, this endpoint answers the same 503 the POST would —
// there is no point minting tokens nothing will accept.
//
// Caller IP trust model: this derives the caller address from the first entry
// of x-forwarded-for. On Vercel that entry is written by the platform's edge
// from the connecting socket, so it is the client address as Vercel saw it;
// off-platform (local dev, other hosts) the header may be absent or
// client-supplied, in which case the token is simply bound to whatever string
// was seen — the HMAC check still holds, the binding is only as strong as the
// header. "unknown" covers the absent case.

const crypto = require("crypto");

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function signingSecret() {
  if (process.env.CONTACT_CHALLENGE_SECRET) {
    return process.env.CONTACT_CHALLENGE_SECRET;
  }
  if (process.env.RESEND_API_KEY) {
    // Derived fallback, documented above: sha256 over a domain-separated
    // prefix plus the transport key. Not printed, not logged, not returned.
    return crypto
      .createHash("sha256")
      .update("contact-challenge:v1:" + process.env.RESEND_API_KEY)
      .digest("hex");
  }
  return "";
}

// See the trust-model comment at the top of this file.
function callerIp(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").trim();
  if (!xff) return "unknown";
  return xff.split(",")[0].trim() || "unknown";
}

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    json(res, 405, { error: "GET only" });
    return;
  }

  const secret = signingSecret();
  if (!secret) {
    json(res, 503, { error: "form transport not configured" });
    return;
  }

  const issuedAtMs = Date.now();
  const nonce = crypto.randomBytes(12).toString("base64url");
  const mac = crypto
    .createHmac("sha256", secret)
    .update(callerIp(req) + "|" + issuedAtMs + "|" + nonce)
    .digest("hex")
    .slice(0, 32);

  const body = { challengeToken: nonce + "." + mac, issuedAtMs };

  // Optional Turnstile plumbing: the site key reaches the page only when the
  // operator has set TURNSTILE_SITE_KEY, and the client renders the widget
  // only when it receives one here. Unset, nothing is exposed and nothing
  // loads. (This site has no generated /runtime-config.js — the challenge
  // response is the runtime-config surface the contact page actually has.)
  const siteKey = String(process.env.TURNSTILE_SITE_KEY || "").trim();
  if (siteKey) body.turnstileSiteKey = siteKey;

  json(res, 200, body);
};
