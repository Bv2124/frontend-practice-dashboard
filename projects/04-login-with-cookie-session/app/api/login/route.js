/**
 * WHAT:  POST /api/login  { email, password }  ->  200 + a session cookie, or 400 / 401.
 * WHY:   The heart of cookie login: check credentials, create a session, set an httpOnly cookie.
 * HOW:   Validate the body, verify the password, create a session, set the cookie, return the user.
 * EDGE CASES: broken JSON, missing fields, wrong password, unknown email (same 401 answer).
 */
import { cookies } from "next/headers";
import { COOKIE_NAME, cookieOptions, createSession, verifyCredentials } from "../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req) {
  // STEP 1: parse and validate the body. 400 means "your request is malformed".
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof body?.email !== "string" || typeof body?.password !== "string" || !body.email || !body.password) {
    return Response.json({ error: "email and password are required" }, { status: 400 });
  }

  // STEP 2: check the credentials. 401 means "we do not know who you are".
  // INTERVIEW TIP: the same message for a wrong password and an unknown email, so attackers cannot
  // find out which emails have accounts.
  const user = verifyCredentials(body.email, body.password);
  if (!user) return Response.json({ error: "Invalid email or password" }, { status: 401 });

  // STEP 3: create the session and hand the browser its cookie.
  const token = await createSession(user.id);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, cookieOptions());

  return Response.json({ user });
}
