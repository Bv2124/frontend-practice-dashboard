/**
 * WHAT:  GET /api/me  ->  the logged-in user, or 401 when nobody is logged in.
 * WHY:   A protected API route. Every protected route starts with the same two lines.
 * HOW:   getCurrentUser() reads the cookie. No user means 401 (not logged in).
 * NOTE:  401 = "who are you?", 403 = "I know you, but you may not do this".
 */
import { getCurrentUser } from "../../../lib/session";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Not logged in" }, { status: 401 });
  return Response.json({ user });
}
