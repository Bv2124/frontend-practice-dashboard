import { COOKIE_NAME, TOKEN_TTL_SECONDS, nowSeconds, safeEqual, signToken } from "../../jwt";
import { USERS } from "../../users";

// POST /api/auth/login -> check credentials, set the cookie
export async function POST(req: Request) {
  // TODO: 1. parse the body (400 for invalid JSON or non string fields).
  // TODO: 2. find the user, compare the password (401 on failure).
  // TODO: 3. signToken(...) and answer with a Set-Cookie header (HttpOnly, SameSite, Path, Max-Age).
  void [req, COOKIE_NAME, TOKEN_TTL_SECONDS, nowSeconds, safeEqual, signToken, USERS];
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
