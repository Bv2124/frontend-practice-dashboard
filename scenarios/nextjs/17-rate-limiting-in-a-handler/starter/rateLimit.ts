// Shared limiter settings and in-memory store.
export const LIMIT = 3; // requests allowed per window
export const WINDOW_MS = 10_000; // window length in milliseconds

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

// One entry per client key.
export const store = new Map<string, { count: number; windowStart: number }>();

export function checkRateLimit(key: string, now: number): RateLimitResult {
  // TODO: compute windowStart, reset the entry when the window changed,
  // count this request, and decide if it is allowed.
  void key;
  void now;
  return { allowed: true, remaining: LIMIT, retryAfterSeconds: 0 };
}
