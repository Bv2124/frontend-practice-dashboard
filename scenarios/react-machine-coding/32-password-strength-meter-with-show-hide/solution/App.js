/**
 * WHAT:  A password input with a live strength meter, rule checklist and show/hide toggle.
 * WHY:   Tests controlled inputs, DERIVED state (no useEffect to sync), pure helper
 *        functions and basic accessibility.
 * HOW:
 *   1. State is just `password` and `visible`.
 *   2. evaluate(password) is a pure function returning every rule with a passed flag.
 *   3. score = number of passed rules; a lookup table gives label and colour.
 *   4. The toggle flips the input type between "password" and "text".
 * EDGE CASES: empty input, unicode symbols, form submit from the toggle button.
 */
import { useState } from "react";
import "./styles.css";

// STEP 1: pure rule checker. Easy to unit test because it needs no React.
function evaluate(password) {
  return [
    { id: "len", label: "At least 8 characters", passed: password.length >= 8 },
    { id: "lower", label: "A lowercase letter", passed: /[a-z]/.test(password) },
    { id: "upper", label: "An uppercase letter", passed: /[A-Z]/.test(password) },
    { id: "digit", label: "A number", passed: /\d/.test(password) },
    // COMMON MISTAKE: a regex with the /g flag keeps lastIndex between .test() calls. Avoid /g here.
    { id: "symbol", label: "A symbol", passed: /[^A-Za-z0-9]/.test(password) },
  ];
}

// STEP 2: lookup table, index = score. Cleaner than a chain of if / else.
const LEVELS = [
  { label: "Enter a password", color: "#e5e7eb" },
  { label: "Weak", color: "#dc2626" },
  { label: "Weak", color: "#dc2626" },
  { label: "Fair", color: "#f59e0b" },
  { label: "Good", color: "#84cc16" },
  { label: "Strong", color: "#16a34a" },
];

export default function App() {
  // STEP 3: the ONLY state. Everything below is calculated while rendering.
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  // INTERVIEW TIP: derived state. Storing `score` in state and syncing it with an
  // effect would add a second render and a chance to go out of sync.
  const rules = evaluate(password);
  const score = rules.filter((r) => r.passed).length;
  const level = LEVELS[score];

  return (
    <main className="card">
      <h1>Create password</h1>
      <label htmlFor="pw">Password</label>
      <div className="field">
        <input
          id="pw"
          // Same input element, only the type changes, so the value is kept.
          type={visible ? "text" : "password"}
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {/* COMMON MISTAKE: a button without type="button" submits a surrounding form. */}
        <button type="button" aria-pressed={visible} onClick={() => setVisible((v) => !v)}>
          {visible ? "Hide" : "Show"}
        </button>
      </div>

      {/* Decorative bars: the text label below carries the real information. */}
      <div className="meter" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className="seg" style={n <= score ? { background: level.color } : undefined} />
        ))}
      </div>
      <p className="strength" aria-live="polite">
        {level.label}
      </p>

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
