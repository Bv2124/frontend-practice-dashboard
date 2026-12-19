"use client";
/**
 * WHAT:  The login form (client component): two inputs, a button, an error message.
 * WHY:   Interviewers check the form states: disabled while sending, a clear error, a redirect on success.
 * HOW:
 *   1. Controlled inputs keep email and password in state.
 *   2. On submit, POST to /api/login. The browser stores the Set-Cookie header by itself.
 *   3. On success, go to /dashboard and refresh so server components see the new cookie.
 * NOTE:  The page never touches the cookie or the token. It is httpOnly, only the server can read it.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event) {
    event.preventDefault(); // STEP 1: stop the browser's own form submit (a full page reload)
    setError("");
    setSubmitting(true); // STEP 2: disable the button so a double click cannot send two requests
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Login failed");
      }
      // STEP 3: success. refresh() makes Next re-run server components, which now see the cookie.
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSubmitting(false); // only on failure: on success we are leaving the page
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" disabled={submitting}>{submitting ? "Logging in..." : "Log in"}</button>
    </form>
  );
}
