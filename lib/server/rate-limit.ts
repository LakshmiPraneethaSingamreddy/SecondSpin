type Entry = { count: number; resetAt: number };

const requests = new Map<string, Entry>();
const WINDOW_MS = 60_000;

export function checkRateLimit(
  request: Request,
  route: string,
  limit: number
): { allowed: boolean; retryAfter: number } {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip =
    request.headers.get("x-real-ip") ??
    forwardedFor?.split(",")[0]?.trim() ??
    "unknown";
  const key = `${route}:${ip}`;
  const now = Date.now();
  const entry = requests.get(key);

  if (requests.size > 2000) {
    for (const [storedKey, storedEntry] of requests) {
      if (storedEntry.resetAt <= now) requests.delete(storedKey);
    }
  }

  if (!entry || entry.resetAt <= now) {
    requests.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfter: 0 };
}
