/**
 * WHAT:  GET /api/auth/me. Reads the JWT cookie, verifies it and returns the current user.
 * WHY:   Shows the other half of cookie auth: verify on EVERY request, answer 401 when invalid.
 * HOW:
 *   1. Read the cookie through req.cookies (works with NextRequest, no next/headers needed).
 *   2. Verify signature and expiry with verifyToken().
 *   3. Return 401 for any problem, otherwise 200 with the user from the payload.
 * EDGE CASES: no cookie, malformed token, tampered payload, expired token.
 */
import { NextRequest } from "next/server";
import { COOKIE_NAME, nowSeconds, verifyToken } from "../../jwt";

export async function GET(req: NextRequest) {
  // STEP 1: no cookie means not logged in.
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    return Response.json({ error: "Not authenticated" }, { status: 401 });
  }

  // STEP 2: verify. COMMON MISTAKE: decoding the payload without checking the signature.
  const result = verifyToken(token, nowSeconds(req));
  if (!result.ok) {
    // The reason is useful for logs. Keep the public message generic.
    return Response.json({ error: "Invalid or expired token" }, { status: 401 });
  }

  // STEP 3: trust the payload only now, because the signature proved the server created it.
  const { sub, name, role, exp } = result.payload;
  return Response.json({ id: sub, username: name, role, expiresAt: exp });
}
