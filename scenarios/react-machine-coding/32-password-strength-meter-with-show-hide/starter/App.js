import { useState } from "react";
import "./styles.css";

// TODO: implement evaluate(password). Return an array of { id, label, passed }.
// Hint: use regexes such as /[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/ with .test(password).
function evaluate(password) {
  return [
    { id: "len", label: "At least 8 characters", passed: false },
    { id: "lower", label: "A lowercase letter", passed: false },
    { id: "upper", label: "An uppercase letter", passed: false },
    { id: "digit", label: "A number", passed: false },
    { id: "symbol", label: "A symbol", passed: false },
  ];
}

// Index = score (0 to 5).
const LEVELS = [
  { label: "Enter a password", color: "#e5e7eb" },
  { label: "Weak", color: "#dc2626" },
  { label: "Weak", color: "#dc2626" },
  { label: "Fair", color: "#f59e0b" },
  { label: "Good", color: "#84cc16" },
  { label: "Strong", color: "#16a34a" },
];

export default function App() {
  const [password, setPassword] = useState("");
  // TODO: add a `visible` boolean state for the show/hide toggle.

  // Derived values: no extra state needed.
  const rules = evaluate(password);
  const score = 0; // TODO: count the rules that passed
  const level = LEVELS[score];

  return (
    <main className="card">
      <h1>Create password</h1>
      <label htmlFor="pw">Password</label>
      <div className="field">
        {/* TODO: type should switch between "password" and "text" */}
        <input id="pw" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {/* TODO: toggle `visible` on click, add aria-pressed, show "Show" or "Hide" */}
        <button type="button">Show</button>
      </div>

      <div className="meter" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          // TODO: colour the first `score` segments with level.color (style={{ background }})
          <span key={n} className="seg" />
        ))}
      </div>
      {/* TODO: make this an aria-live="polite" region */}
      <p className="strength">{level.label}</p>

      <ul className="rules">
        {rules.map((r) => (
          <li key={r.id} className={r.passed ? "ok" : ""}>
            {r.passed ? "✓" : "○"} {r.label}
          </li>
        ))}
      </ul>
    </main>
  );
}
