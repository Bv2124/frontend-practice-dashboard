/**
 * WHAT:  /dashboard, a protected page. Only a logged-in user sees it.
 * WHY:   The classic "protected route" task. The check must happen on the SERVER.
 * HOW:   Read the user from the session cookie. No user means redirect to /login.
 *        The HTML of a protected page is never sent to someone who is not logged in.
 * COMMON MISTAKE: checking in a useEffect on the client. The protected HTML would already be
 *        sent (and flash on screen) before the check runs.
 */
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/session";
import LogoutButton from "./logout-button";

export const dynamic = "force-dynamic"; // depends on the cookie, so it can never be cached

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  // STEP 1: who is asking?
  const user = await getCurrentUser();

  // STEP 2: nobody? Send them to the login page. redirect() stops the render right here.
  if (!user) redirect("/login");

  // STEP 3: only logged-in users reach this line.
  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <p>
        You are logged in as <strong>{user.email}</strong>.
      </p>
      <p className="muted">This page is rendered on the server and is only sent when your session cookie is valid.</p>
      <LogoutButton />
    </main>
  );
}
