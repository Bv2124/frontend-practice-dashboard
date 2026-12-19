/**
 * WHAT:  POST /api/auth/logout. Clears the auth cookie.
 * WHY:   Logout is part of every login flow. A cookie can only be removed by overwriting it
 *        with the same name and Path and an expiry in the past (Max-Age=0).
 * HOW:
 *   1. Send Set-Cookie with an empty value and Max-Age=0.
 *   2. The browser deletes the cookie immediately.
 * EDGE CASES: logging out when not logged in is fine (idempotent).
 */
import { COOKIE_NAME } from "../../jwt";

export async function POST() {
  // STEP 1: same name, same Path, Max-Age=0.
  // COMMON MISTAKE: a different Path or attributes creates a second cookie instead of deleting.
  // INTERVIEW TIP: a JWT stays valid until it expires. A real logout may also need a denylist.
  return Response.json(
    { ok: true },
    { headers: { "Set-Cookie": `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0` } }
  );
}
