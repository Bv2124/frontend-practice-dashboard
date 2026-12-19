/**
 * WHAT:  GET /api/old-dashboard answers with a redirect to /dashboard.
 * WHY:   Redirects are the first thing to know about moving URLs; interviewers check the status
 *        code and that a redirect needs an absolute URL in a route handler.
 * HOW:
 *   1. Build an absolute URL with `new URL("/dashboard", req.url)`.
 *   2. Return `NextResponse.redirect(url)`; the default status is 307.
 * EDGE CASES: use 308 (or `permanentRedirect` in pages) when the move is permanent.
 */
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  // STEP 1: `NextResponse.redirect` needs an absolute URL. `req.url` supplies the origin.
  // COMMON MISTAKE: `NextResponse.redirect("/dashboard")` throws because the URL is relative.
  const target = new URL("/dashboard", req.url);

  // STEP 2: 307 = temporary, keeps the HTTP method. Pass `{ status: 308 }` for permanent.
  // INTERVIEW TIP: 301/302 may turn POST into GET; 307/308 keep the method.
  return NextResponse.redirect(target);
}
