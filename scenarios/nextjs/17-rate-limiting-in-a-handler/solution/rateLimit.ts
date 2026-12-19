/**
 * WHAT:  A tiny fixed window rate limiter that keeps its counters in memory.
 * WHY:   Interviewers ask for rate limiting to check API protection, status codes (429),
 *        headers (Retry-After) and an understanding of the limits of in-memory state.
 * HOW:
 *   1. Every client key has { count, windowStart } in a Map.
 *   2. windowStart = the start of the current time slot (now rounded down to the window size).
 *   3. If the stored slot is old, start a new one with count 0.
 *   4. Count the request. If count > LIMIT it is blocked; Retry-After = time left in the slot.
 * EDGE CASES: first request, exact window boundary, many clients (memory growth), clock input.
 * COMPLEXITY: O(1) per request, O(clients) memory (old entries are swept).
 */

// Settings in one place so they are easy to change and to explain.
export const LIMIT = 3; // requests allowed per window
export const WINDOW_MS = 10_000; // window length in milliseconds

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

// STEP 1: the store. Module level, so every request in this process shares it.
// COMMON MISTAKE: on serverless or with several instances each copy has its own Map,
// so the real limit is higher. Production needs a shared store such as Redis.
export const store = new Map<string, { count: number; windowStart: number }>();

// Remove entries from older windows so the Map does not grow forever.
function sweep(now: number): void {
  for (const [key, entry] of store) {
    if (entry.windowStart + WINDOW_MS <= now) store.delete(key);
  }
}

export function checkRateLimit(key: string, now: number): RateLimitResult {
  // STEP 2: find the start of the current window.
  // Analogy: a turnstile that resets its counter on every full ten seconds of the clock.
  const windowStart = Math.floor(now / WINDOW_MS) * WINDOW_MS;
  sweep(now);

  // STEP 3: get the entry, or start a fresh one when the window changed.
  let entry = store.get(key);
  if (!entry || entry.windowStart !== windowStart) {
    entry = { count: 0, windowStart };
    store.set(key, entry);
  }

  // STEP 4: count this request and decide.
  entry.count += 1;
  const allowed = entry.count <= LIMIT;
  const remaining = Math.max(0, LIMIT - entry.count);

  // Seconds until the window ends, rounded UP so the client never retries too early.
  // INTERVIEW TIP: Retry-After is in whole seconds (or an HTTP date).
  const retryAfterSeconds = Math.ceil((windowStart + WINDOW_MS - now) / 1000);

  return { allowed, remaining, retryAfterSeconds };
}
