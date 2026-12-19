import { checkRateLimit } from "../rateLimit";

// GET /api/limited -> rate limited endpoint
export async function GET(req: Request) {
  // TODO: 1. read the client id (x-client-id, then x-forwarded-for, then "unknown").
  // TODO: 2. read the clock from x-test-now (400 if it is not a number) or Date.now().
  // TODO: 3. call checkRateLimit; answer 429 with Retry-After when blocked, else 200.
  void req;
  void checkRateLimit;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
