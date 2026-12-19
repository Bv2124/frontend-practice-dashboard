import { NextRequest } from "next/server";
import { COOKIE_NAME, nowSeconds, verifyToken } from "../../jwt";

// GET /api/auth/me -> who is logged in?
export async function GET(req: NextRequest) {
  // TODO: read the cookie with req.cookies.get(COOKIE_NAME)?.value (401 when missing).
  // TODO: verifyToken(token, nowSeconds(req)); 401 when it is not ok, else return the user.
  void [req, COOKIE_NAME, nowSeconds, verifyToken];
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
