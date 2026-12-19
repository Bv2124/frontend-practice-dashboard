/**
 * WHAT:  One helper that answers "who is logged in right now?" for pages and route handlers.
 * WHY:   Pages and APIs must use the SAME check. If each wrote its own, one would be forgotten.
 * HOW:   Read the cookie with next/headers, then ask the session store.
 * INTERVIEW TIP: protect on the SERVER. Hiding a link in the UI is not security.
 */
import { cookies } from "next/headers";
import { COOKIE_NAME, userForToken } from "./auth";

export async function getCurrentUser() {
  const jar = await cookies(); // cookies() is async in recent Next.js versions
  return userForToken(jar.get(COOKIE_NAME)?.value);
}
