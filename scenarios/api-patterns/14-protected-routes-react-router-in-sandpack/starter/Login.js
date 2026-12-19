import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./auth";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // TODO: read the page the visitor wanted from location.state?.from?.pathname (default "/dashboard")
  const from = "/dashboard";

  // TODO: if a user is already logged in, return <Navigate to={from} replace />

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    await login(name.trim());
    // TODO: navigate back to `from` with { replace: true }
    setSubmitting(false);
  }

  return (
    <section>
      <h1>Log in</h1>
      {/* TODO: when location.state?.from exists show: Please log in to view {path} */}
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
