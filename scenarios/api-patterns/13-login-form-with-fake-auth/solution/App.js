/**
 * WHAT:  A login form with client side validation, a fake auth API and a welcome screen.
 * WHY:   Forms plus async state are in almost every interview. They check controlled
 *        inputs, validation timing, double submit protection, error display and a11y.
 * HOW:
 *   1. `values`, `touched`, `status` and `serverError` hold the form state.
 *   2. `validate` is a pure function: values in, errors out.
 *   3. Submit validates first, then calls login() inside try / catch / finally.
 *   4. status "submitting" disables the button and ignores a second submit.
 *   5. On success we keep only the user (the token stays out of the UI state here).
 * EDGE CASES: empty fields, bad email, short password, wrong credentials, server down,
 *             double click, typing again after an error, logging out.
 */
import { useState } from "react";
import { login, authConfig } from "./authApi";
import "./styles.css";

// STEP 1: a pure validation function. Easy to test, no React inside.
// INTERVIEW TIP: say that client validation is for UX only, the server must validate again.
function validate(values) {
  const errors = {};
  const email = values.email.trim();
  if (!email) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Enter a valid email like name@example.com";
  if (!values.password) errors.password = "Password is required";
  else if (values.password.length < 6) errors.password = "Password must be at least 6 characters";
  return errors;
}

export default function App() {
  const [user, setUser] = useState(null);

  // STEP 2: form state. One `values` object keeps the handlers short.
  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // "idle" | "submitting"
  const [serverError, setServerError] = useState("");

  const errors = validate(values);
  // Show a message only after the user left the field or tried to submit.
  // COMMON MISTAKE: showing "required" on every field while the user is still typing.
  const showError = (name) => (touched[name] || submitAttempted) && errors[name];

  // STEP 3: generic handlers driven by the input's `name` attribute.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setServerError(""); // typing again clears the old server message
  }
  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  // STEP 4: submit.
  async function handleSubmit(event) {
    event.preventDefault(); // COMMON MISTAKE: forgetting this reloads the page
    if (status === "submitting") return; // ignore double submits
    setSubmitAttempted(true);
    if (Object.keys(validate(values)).length > 0) return; // do not call the API

    setStatus("submitting");
    setServerError("");
    try {
      const result = await login(values);
      // INTERVIEW TIP: keep tokens out of localStorage if you can (XSS can read it).
      // A real app would get an httpOnly cookie from the server instead.
      setUser(result.user);
    } catch (err) {
      setServerError(err.message); // keep the typed values so the user can fix them
    } finally {
      setStatus("idle"); // always release the button, success or failure
    }
  }

  // STEP 5: log out resets everything, including the password.
  function handleLogout() {
    setUser(null);
    setValues({ email: "", password: "" });
    setTouched({ email: false, password: false });
    setSubmitAttempted(false);
    setServerError("");
  }

  if (user) {
    return (
      <main className="card">
        <h1>Welcome, {user.name}</h1>
        <p>You are signed in as {user.email}.</p>
        <button type="button" className="secondary" onClick={handleLogout}>
          Log out
        </button>
      </main>
    );
  }

  const submitting = status === "submitting";

  return (
    <main className="card">
      <h1>Sign in</h1>
      {/* noValidate: we show our own accessible messages instead of browser bubbles */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError("email") ? "true" : "false"}
            aria-describedby={showError("email") ? "email-error" : undefined}
          />
          {showError("email") && (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError("password") ? "true" : "false"}
            aria-describedby={showError("password") ? "password-error" : undefined}
          />
          {showError("password") && (
            <p id="password-error" className="field-error">
              {errors.password}
            </p>
          )}
        </div>

        {/* role="alert" makes screen readers announce the server message at once */}
        {serverError && (
          <div className="alert" role="alert">
            {serverError}
          </div>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <label className="sim">
        <input
          type="checkbox"
          onChange={(e) => {
            authConfig.serverDown = e.target.checked; // the fake API reads this on every call
          }}
        />
        Simulate server down
      </label>
      <p className="hint">Try demo@example.com / password123</p>
    </main>
  );
}
