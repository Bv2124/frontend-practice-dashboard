/**
 * WHAT:  Read a cookie from the request and set a cookie on the response.
 * WHY:   Interviewers ask how you keep small bits of state between requests (theme, session id)
 *        and how a route handler talks to cookies.
 * HOW:
 *   1. GET: `req.cookies.get(name)?.value` reads what the browser sent.
 *   2. POST: build a NextResponse, call `res.cookies.set(...)`, return it.
 *   3. Validate the value before saving it.
 * EDGE CASES: no cookie sent, a value that is not allowed, invalid JSON body.
 * NOTE: in a real app `cookies()` from next/headers also works. This runner has no request scope,
 *       so we use `req.cookies` and `res.cookies`, which are always safe.
 */
import { NextRequest, NextResponse } from "next/server";

const THEMES = ["light", "dark"];

// GET /api/preferences
export async function GET(req: NextRequest) {
  // STEP 1: `get()` returns `{ name, value }` or `undefined`, so use `?.value` and a default.
  // COMMON MISTAKE: `req.cookies.get("theme").value` crashes when the cookie is missing.
  const theme = req.cookies.get("theme")?.value ?? "light";
  return NextResponse.json({ theme });
}

// POST /api/preferences
export async function POST(req: NextRequest) {
  let body: { theme?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // STEP 2: validate BEFORE writing the cookie.
  const theme = typeof body?.theme === "string" ? body.theme : "";
  if (!THEMES.includes(theme)) {
    return NextResponse.json({ error: "theme must be light or dark" }, { status: 400 });
  }

  // STEP 3: create the response first, then attach the cookie to it.
  const res = NextResponse.json({ theme });
  // INTERVIEW TIP: `path: "/"` makes the cookie available on the whole site, `maxAge` is in seconds.
  // For a session token you would also add httpOnly: true, secure: true and sameSite.
  res.cookies.set("theme", theme, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  return res;
}
