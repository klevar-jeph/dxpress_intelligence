const EXPECTED_ACTION = "enquiry";
const MAX_TOKEN_LENGTH = 2048;
const VERIFY_TIMEOUT_MS = 10_000;

type SiteverifyResult = {
  success?: boolean;
  action?: string;
  hostname?: string;
};

/**
 * Verifies a Turnstile token against Cloudflare's canonical siteverify endpoint.
 *
 * Configuration:
 * - `TURNSTILE_SECRET` — Worker secret; when unset, verification is skipped
 *   (documented dev/test bypass). Once set, every check below fails closed.
 * - `TURNSTILE_HOSTNAMES` — comma-separated hostnames the widget may run on
 *   (e.g. `dxpressintelligence.com,www.dxpressintelligence.com`); required
 *   whenever the secret is set.
 *
 * The widget is rendered with `action: "enquiry"` and a matching `action` is
 * required from siteverify so tokens minted for another action are rejected.
 */
export async function verifyTurnstileToken(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true;

  const expectedHostnames = new Set(
    (process.env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((hostname) => hostname.trim().toLowerCase())
      .filter(Boolean),
  );

  if (
    typeof token !== "string" ||
    token.length === 0 ||
    token.length > MAX_TOKEN_LENGTH ||
    expectedHostnames.size === 0
  ) {
    return false;
  }

  let result: SiteverifyResult;
  try {
    const body = new URLSearchParams({ secret, response: token });
    // `remoteip` is optional; skip it when the client address is unknown.
    if (ip && ip !== "unknown-client") body.set("remoteip", ip);

    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });
    if (!response.ok) return false;
    result = (await response.json()) as SiteverifyResult;
  } catch {
    // Fail closed: a network error must not admit an unverified submission.
    return false;
  }

  return (
    result.success === true &&
    result.action === EXPECTED_ACTION &&
    typeof result.hostname === "string" &&
    expectedHostnames.has(result.hostname.toLowerCase())
  );
}
