/**
 * WHAT:  Helpers that implement the server side of CORS with an origin allow list.
 * WHY:   CORS questions are common: interviewers want to know who enforces it (the browser),
 *        what a preflight is and why "*" is dangerous or not allowed with cookies.
 * HOW:
 *   1. Read the Origin header the browser adds to cross origin requests.
 *   2. Compare it with an allow list. Never echo it back without checking.
 *   3. Build the response headers: ACAO (exact origin), Vary: Origin, optional credentials.
 *   4. For preflights also add the allowed methods, headers and a cache time.
 * EDGE CASES: no Origin header, unknown origin, unsupported method, caches mixing origins (Vary).
 */

// STEP 1: the allow list. Exact string match, including scheme and port.
// COMMON MISTAKE: using endsWith("example.com") also allows "https://evilexample.com".
export const ALLOWED_ORIGINS = ["https://app.example.com", "https://admin.example.com"];
export const ALLOWED_METHODS = ["GET", "POST"];
export const ALLOWED_HEADERS = ["content-type", "authorization"];

export interface CorsDecision {
  allowed: boolean; // false only when an Origin header is present but not on the allow list
  headers: Record<string, string>; // headers to add to the response
}

export function evaluateCors(req: Request): CorsDecision {
  const origin = req.headers.get("origin");

  // STEP 2: no Origin header means a same origin call, curl or another server.
  // CORS does not apply, so there is nothing to add.
  if (origin === null) return { allowed: true, headers: {} };

  // STEP 3: unknown origin. The caller will answer 403 and add no CORS headers.
  // INTERVIEW TIP: CORS only stops browsers. curl ignores it, so it is not authentication.
  if (!ALLOWED_ORIGINS.includes(origin)) return { allowed: false, headers: {} };

  // STEP 4: allowed origin. Echo that exact origin (never "*" together with credentials).
  return {
    allowed: true,
    headers: {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Credentials": "true",
      // Vary tells caches that the response depends on the Origin header.
      // COMMON MISTAKE: forgetting Vary lets a CDN serve one origin's headers to another.
      Vary: "Origin",
    },
  };
}

// Extra headers for the answer to a preflight request.
export function preflightHeaders(): Record<string, string> {
  return {
    "Access-Control-Allow-Methods": ALLOWED_METHODS.join(", "),
    "Access-Control-Allow-Headers": ALLOWED_HEADERS.join(", "),
    // The browser may cache the preflight result for 10 minutes.
    "Access-Control-Max-Age": "600",
  };
}
