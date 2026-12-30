import "server-only";

/**
 * Small in-memory sliding-window limiter for the admin login.
 * Note: on serverless this is per-instance, so it slows brute force rather than
 * guaranteeing a global limit. The long ADMIN_PASSWORD is the real defence.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, number[]>();

export function checkRateLimit(key: string): { ok: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) {
    attempts.set(key, recent);
    return { ok: false, retryAfterSeconds: Math.ceil((recent[0] + WINDOW_MS - now) / 1000) };
  }
  recent.push(now);
  attempts.set(key, recent);
  if (attempts.size > 5000) attempts.clear();
  return { ok: true, retryAfterSeconds: 0 };
}

export function resetRateLimit(key: string) {
  attempts.delete(key);
}
