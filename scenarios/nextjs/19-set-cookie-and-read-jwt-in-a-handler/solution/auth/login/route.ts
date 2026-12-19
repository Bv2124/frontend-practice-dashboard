/**
 * WHAT:  POST /api/auth/login. Checks credentials and sets a signed JWT in an HttpOnly cookie.
 * WHY:   Cookie based auth is the standard answer for web apps. Interviewers test cookie flags,
 *        status codes (400 vs 401) and why the token is not returned to JavaScript.
 * HOW:
 *   1. Parse and validate the JSON body (400 when fields are missing).
 *   2. Find the user and compare the password (401 when wrong, same message for both cases).
 *   3. Sign a JWT and send it with Set-Cookie: HttpOnly; SameSite; Path; Max-Age.
 * EDGE CASES: invalid JSON, non string values, unknown user, wrong password.
 */
import { COOKIE_NAME, TOKEN_TTL_SECONDS, nowSeconds, safeEqual, signToken } from "../../jwt";
import { USERS } from "../../users";

export async function POST(req: Request) {
  // STEP 1: read and validate the body.
  let body: { username?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof body.username !== "string" || typeof body.password !== "string") {
    return Response.json({ error: "username and password are required" }, { status: 400 });
  }

  // STEP 2: check the credentials.
  // INTERVIEW TIP: answer the same 401 for "unknown user" and "wrong password",
  // so attackers cannot discover which usernames exist.
  const user = USERS.find((u) => u.username === body.username);
  if (!user || !safeEqual(user.password, body.password)) {
    return Response.json({ error: "Invalid credentials" }, { status: 401 });
  }

  // STEP 3: sign the token. It holds only what the server needs to read later.
  // COMMON MISTAKE: putting the password or other secrets in the payload (it is readable).
  const token = signToken({ sub: user.id, name: user.username, role: user.role }, nowSeconds(req));

  // STEP 4: the cookie.
  //  HttpOnly: JavaScript cannot read it, so an XSS bug cannot steal the token.
  //  SameSite=Lax: not sent on cross site POSTs, which blocks most CSRF.
  //  Secure: HTTPS only. Enabled in production (localhost runs on http).
  //  Max-Age: same lifetime as the token.
  const flags = [
    `${COOKIE_NAME}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${TOKEN_TTL_SECONDS}`,
  ];
  if (process.env.NODE_ENV === "production") flags.push("Secure");

  return Response.json(
    { ok: true, user: { id: user.id, username: user.username, role: user.role } },
    { headers: { "Set-Cookie": flags.join("; ") } }
  );
}
