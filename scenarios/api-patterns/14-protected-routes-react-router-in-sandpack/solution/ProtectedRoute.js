/**
 * WHAT:  <ProtectedRoute> is a layout route that only lets logged in users through.
 * WHY:   Route guards are the standard auth question for React Router. Interviewers check
 *        Outlet based layout routes, redirect with `replace`, remembering the original
 *        page, the "session still loading" state, and that you know it is UX not security.
 * HOW:
 *   1. Read { user, loading } from the auth context.
 *   2. While the session is being restored, show a small loading message.
 *   3. No user: <Navigate> to /login, passing the current location in `state`.
 *   4. A user: render <Outlet /> so the matching child route appears.
 * EDGE CASES: reload on a private page (loading first), deep links, logout while on a
 *             private page, back button after a redirect.
 */
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./auth";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // STEP 1: wait for the session check.
  // COMMON MISTAKE: redirecting while `loading` is true. A user who is really logged in
  // would be bounced to the login page on every refresh.
  if (loading) {
    return <p role="status">Checking session...</p>;
  }

  // STEP 2: not logged in. `replace` swaps the history entry, so Back does not return
  // to the protected URL and bounce again (a redirect loop for the user).
  // INTERVIEW TIP: `state.from` remembers the wanted page so login can send them back.
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // STEP 3: allowed. <Outlet /> renders the matching child route.
  // Analogy: the bouncer checks the list once, then opens the door to every room behind it.
  // INTERVIEW TIP: this only hides UI. The real check must happen on the server API.
  return <Outlet />;
}
