import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./auth";

// The login page. It sends the visitor back to the page they originally asked for.
export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // STEP 1: where did the visitor want to go? ProtectedRoute stored it in location.state.
  // Opening /login directly has no state, so we fall back to the dashboard.
  const wanted = location.state?.from?.pathname;
  const from = wanted ?? "/dashboard";

  // STEP 2: already logged in? Do not show the form, go straight on.
  // INTERVIEW TIP: use <Navigate> for redirects during render, navigate() for events.
  if (user) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    await login(name.trim());
    // STEP 3: go back to the wanted page. `replace` keeps /login out of the Back history.
    navigate(from, { replace: true });
  }

  return (
    <section>
      <h1>Log in</h1>
      {wanted && <p className="notice">Please log in to view {wanted}</p>}
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit" disabled={submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>
    </section>
  );
}
