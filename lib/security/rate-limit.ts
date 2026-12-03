type RateLimitResult = { allowed: boolean; remaining: number };

const localHits = new Map<string, { count: number; expiresAt: number }>();

function localRateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const existing = localHits.get(key);
  if (!existing || existing.expiresAt < now) {
    localHits.set(key, { count: 1, expiresAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  existing.count += 1;
  return { allowed: existing.count <= limit, remaining: Math.max(0, limit - existing.count) };
}

async function upstashRateLimit(key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return localRateLimit(key, limit, windowSeconds * 1000);

  const command = async (payload: unknown[]) =>
    fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

  const increment = await command(["INCR", key]);
  if (!increment.ok) throw new Error("Rate-limit provider request failed");
  const incrementResult = (await increment.json()) as { result: number };
  const count = Number(incrementResult.result);
  if (count === 1) await command(["EXPIRE", key, windowSeconds]);
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}

export async function enforceEnquiryRateLimit(identifier: string): Promise<RateLimitResult> {
  const limit = Number(process.env.ENQUIRY_RATE_LIMIT ?? 5);
  const windowSeconds = Number(process.env.ENQUIRY_RATE_WINDOW_SECONDS ?? 60);
  return upstashRateLimit(`dxpress:enquiry:${identifier}`, limit, windowSeconds);
}

export function getClientIdentifier(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim();
  return ip || request.headers.get("x-real-ip") || "unknown-client";
}
