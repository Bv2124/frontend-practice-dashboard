import { useState } from "react";
import { login, authConfig } from "./authApi";
import "./styles.css";

// TODO: write validate(values) -> { email?: string, password?: string }
// Hint: email needs a "@" and a dot after it, password needs at least 6 characters.
function validate(values) {
  return {};
}

export default function App() {
  const [user, setUser] = useState(null);
  // TODO: add state for `values` ({ email, password }), `touched`, `status` and `serverError`

  // TODO: handleChange(event) -> update values using event.target.name / value
  // TODO: handleBlur(event) -> mark the field as touched
  // TODO: handleSubmit(event) -> preventDefault, validate, call login(values) in try / catch / finally

  if (user) {
    return (
      <main className="card">
        <h1>Welcome, {user.name}</h1>
        {/* TODO: add a Log out button that sets the user back to null */}
      </main>
    );
  }

  return (
    <main className="card">
      <h1>Sign in</h1>
      <form noValidate>
        <div className="field">
          <label htmlFor="email">Email</label>
          {/* TODO: make this input controlled and show its error with aria-invalid + aria-describedby */}
          <input id="email" name="email" type="email" autoComplete="username" />
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" />
        </div>

        {/* TODO: show serverError here in <div className="alert" role="alert"> */}

        {/* TODO: disable while submitting and change the text to "Signing in..." */}
        <button type="submit">Sign in</button>
      </form>

      <label className="sim">
        <input
          type="checkbox"
          onChange={(e) => {
            authConfig.serverDown = e.target.checked;
          }}
        />
        Simulate server down
      </label>
      <p className="hint">Try demo@example.com / password123</p>
    </main>
  );
}
