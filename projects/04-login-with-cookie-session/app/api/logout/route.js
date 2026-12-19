/**
 * WHAT:  POST /api/logout  ->  204. Ends the session on the server and clears the cookie.
 * WHY:   Logging out must delete the SERVER session. Only clearing the cookie leaves a valid
 *        session id alive for anyone who copied it.
 * HOW:   Read the cookie, destroy the matching session, delete the cookie.
 * NOTE:  POST (not GET) so a link or an image tag on another site cannot log you out.
 */
import { cookies } from "next/headers";
import { COOKIE_NAME, destroySession } from "../../../lib/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (token) await destroySession(token); // STEP 1: forget the session on the server
  jar.delete(COOKIE_NAME); // STEP 2: tell the browser to drop the cookie
  return new Response(null, { status: 204 });
}
