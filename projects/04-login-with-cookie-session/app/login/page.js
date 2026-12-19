/**
 * WHAT:  The /login page. A server component that wraps the client-side form.
 * WHY:   Someone who is already logged in should not see the form again: send them to /dashboard.
 * HOW:   Check the session on the server first, then render the interactive form.
 * INTERVIEW TIP: keep the server part tiny and move only the interactive part to a client component.
 */
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/session";
import LoginForm from "./login-form";

export const dynamic = "force-dynamic"; // depends on the cookie, so it can never be cached

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  return (
    <main>
      <h1>Log in</h1>
      <p className="muted">
        Demo account: <code>demo@example.com</code> / <code>password123</code>
      </p>
      <LoginForm />
    </main>
  );
}
