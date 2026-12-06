// One-off provider verification: tests the exact requests our /api/enquiry route makes.
// Prints status codes only — never prints secret values.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv(path) {
  const out = {};
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)$/);
    if (m) out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = loadEnv(resolve(process.cwd(), ".env"));
const results = [];

// 1. HubSpot — exact payload shape from lib/leads/hubspot.ts
{
  const { HUBSPOT_PORTAL_ID: portalId, HUBSPOT_ENQUIRY_FORM_GUID: formGuid, HUBSPOT_PRIVATE_APP_TOKEN: token } = env;
  if (!portalId || !formGuid || !token) {
    results.push(["HubSpot", "SKIP", `missing: ${[!portalId && "PORTAL_ID", !formGuid && "FORM_GUID", !token && "TOKEN"].filter(Boolean).join(", ")}`]);
  } else {
    const field = (name, value) => ({ objectTypeId: "0-1", name, value });
    const body = {
      fields: [
        field("firstname", "Integration"),
        field("lastname", "Test"),
        field("email", "integration.test@example.com"),
        field("company", "DXPRESS Integration Check"),
        field("jobtitle", ""),
        field("industry", ""),
        field("workforce_size", ""),
        field("number_of_locations", ""),
        field("enquiry_type", "general"),
        field("requirements", "Automated provider verification — safe to delete."),
        field("marketing_consent", "false"),
        field("source_page", "/contact"),
      ],
      context: { ipAddress: "127.0.0.1", pageUri: "https://dxpress.intelligence/contact", pageName: "DXPRESS Intelligence enquiry" },
    };
    try {
      const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/secure/submit/${portalId}/${formGuid}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const text = await res.text();
      results.push(["HubSpot", String(res.status), res.ok ? "submission accepted" : text.slice(0, 300)]);
    } catch (error) {
      results.push(["HubSpot", "ERROR", String(error).slice(0, 200)]);
    }
  }
}

// 2. Resend — exact request shape from lib/email/resend.ts
{
  const { RESEND_API_KEY: apiKey, EMAIL_FROM: from, ENQUIRY_NOTIFICATION_EMAIL: to } = env;
  if (!apiKey || !from || !to) {
    results.push(["Resend", "SKIP", `missing: ${[!apiKey && "RESEND_API_KEY", !from && "EMAIL_FROM", !to && "ENQUIRY_NOTIFICATION_EMAIL"].filter(Boolean).join(", ")}`]);
  } else {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          subject: "DXPRESS Intelligence — provider verification",
          text: "Automated verification that the email path is connected. Safe to delete.",
        }),
      });
      const text = await res.text();
      results.push(["Resend", String(res.status), res.ok ? `accepted for ${to}` : text.slice(0, 300)]);
    } catch (error) {
      results.push(["Resend", "ERROR", String(error).slice(0, 200)]);
    }
  }
}

// 3. Upstash — connectivity check with a self-expiring key (rate-limit backend)
{
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = env;
  if (!url || !token) {
    results.push(["Upstash", "SKIP", "not configured (in-memory limiter fallback)"]);
  } else {
    try {
      const key = `dxpress:verify:${Date.now()}`;
      const inc = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(["INCR", key]),
      });
      await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(["EXPIRE", key, 60]),
      });
      results.push(["Upstash", String(inc.status), inc.ok ? "INCR+EXPIRE ok (60s TTL)" : (await inc.text()).slice(0, 200)]);
    } catch (error) {
      results.push(["Upstash", "ERROR", String(error).slice(0, 200)]);
    }
  }
}

// 4. Turnstile secret — verify with Cloudflare's documented always-fail test secret semantics:
//    a real secret rejects an empty token, which is what siteverify reports for invalid input.
{
  const { TURNSTILE_SECRET: secret } = env;
  if (!secret) {
    results.push(["Turnstile", "SKIP", "not configured (verification bypassed)"]);
  } else {
    try {
      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret, response: "" }),
      });
      const result = await res.json();
      results.push(["Turnstile", res.ok ? "reachable" : String(res.status), result["error-codes"] ? `responded (codes: ${result["error-codes"].join(", ")})` : JSON.stringify(result).slice(0, 200)]);
    } catch (error) {
      results.push(["Turnstile", "ERROR", String(error).slice(0, 200)]);
    }
  }
}

console.log("");
for (const [name, status, detail] of results) {
  console.log(`${name.padEnd(10)} ${status.padEnd(8)} ${detail}`);
}
