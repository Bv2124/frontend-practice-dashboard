import { COOKIE_NAME } from "../../jwt";

// POST /api/auth/logout -> clear the cookie
export async function POST() {
  // TODO: answer 200 with Set-Cookie: token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0
  void COOKIE_NAME;
  return Response.json({ error: "Not implemented" }, { status: 501 });
}
