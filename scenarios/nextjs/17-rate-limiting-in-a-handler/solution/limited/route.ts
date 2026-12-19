/**
 * WHAT:  GET /api/limited, an endpoint protected by a fixed window rate limiter.
 * WHY:   Shows how a Route Handler identifies a client, reads headers and answers 429.
 * HOW:
 *   1. Identify the client from headers (never from the body).
 *   2. Read the "now" value through an injectable clock so the behaviour is testable.
 *   3. Ask the limiter. Blocked -> 429 + Retry-After. Allowed -> 200 + rate limit headers.
 * EDGE CASES: missing client header, invalid clock header, different clients, new window.
 */
import { LIMIT, checkRateLimit } from "../rateLimit";

// STEP 1: who is calling?
// INTERVIEW TIP: x-forwarded-for can be spoofed unless your proxy overwrites it.
function clientKey(req: Request): string {
  const id = req.headers.get("x-client-id");
  if (id) return id;
  const forwarded = req.headers.get("x-forwarded-for");
  // The header can contain a list "client, proxy1, proxy2". The first one is the client.
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

// STEP 2: injectable clock. Real traffic has no x-test-now, so it uses Date.now().
// Returns null when the header is present but not a number.
function readNow(req: Request): number | null {
  const raw = req.headers.get("x-test-now");
  if (raw === null) return Date.now();
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export async function GET(req: Request) {
  const now = readNow(req);
  // COMMON MISTAKE: letting NaN flow into the maths and returning a 500 or a wrong window.
  if (now === null) {
    return Response.json({ error: "Invalid x-test-now" }, { status: 400 });
  }

  // STEP 3: ask the limiter.
  const result = checkRateLimit(clientKey(req), now);

  // STEP 4: blocked requests get 429 (Too Many Requests) and Retry-After.
  if (!result.allowed) {
    return Response.json(
      { error: "Too many requests", retryAfter: result.retryAfterSeconds },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfterSeconds),
          "X-RateLimit-Limit": String(LIMIT),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  // STEP 5: allowed requests tell the client how much budget is left.
  return Response.json(
    { ok: true, remaining: result.remaining },
    {
      headers: {
        "X-RateLimit-Limit": String(LIMIT),
        "X-RateLimit-Remaining": String(result.remaining),
      },
    }
  );
}
