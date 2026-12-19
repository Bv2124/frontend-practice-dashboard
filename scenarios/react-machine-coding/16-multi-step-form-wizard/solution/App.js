/**
 * WHAT:  A 3-step onboarding wizard (Account, Plan, Confirm) with per-step validation.
 * WHY:   Tests state design (what lives where), derived state, validation timing
 *        and a form that does not lose data when you navigate.
 * HOW:
 *   1. `step` (number) and `data` (ONE object for all fields) live in the parent.
 *   2. `validateStep(step, data)` is pure and checks only the current step.
 *   3. Next is blocked while the step has errors; errors show after an attempt.
 *   4. Back just decrements the step; data stays, so nothing is lost.
 *   5. The last step is a real form submit with a read-only summary.
 * EDGE CASES: Back at step 0, Next on the last step, whitespace-only name, restart.
 */
import { useState } from "react";
import "./styles.css";

const STEPS = ["Account", "Plan", "Confirm"];
const PLANS = [
  { id: "free", label: "Free", price: 0 },
  { id: "pro", label: "Pro", price: 9 },
  { id: "team", label: "Team", price: 29 },
];
const EMPTY = { name: "", email: "", plan: "" };
const LAST = STEPS.length - 1;

// STEP 1: pure validation for ONE step. Easy to test, no React needed.
function validateStep(step, data) {
  const errors = {};
  if (step === 0) {
    if (!data.name.trim()) errors.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email";
  }
  if (step === 1 && !data.plan) errors.plan = "Choose a plan";
  return errors;
}

export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(EMPTY);
  const [attempted, setAttempted] = useState(false); // did the user press Next on THIS step?
  const [done, setDone] = useState(false);

  // STEP 2: derive errors. Never store them; they follow from (step, data).
  const errors = validateStep(step, data);
  const hasErrors = Object.keys(errors).length > 0;
  const shown = attempted ? errors : {};

  // INTERVIEW TIP: all fields live in the PARENT. If each step kept its own state,
  // unmounting a step (conditional render) would throw the answers away.
  function update(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  // STEP 3: navigation.
  function next() {
    if (hasErrors) {
      setAttempted(true); // reveal the errors, stay on this step
      return;
    }
    setStep((s) => Math.min(s + 1, LAST));
    setAttempted(false); // new step starts clean
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
    setAttempted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Enter inside a text input also submits, so guard: only finish on the last step.
    if (step === LAST) setDone(true);
    else next();
  }

  function restart() {
    setData(EMPTY);
    setStep(0);
    setAttempted(false);
    setDone(false);
  }

  const plan = PLANS.find((p) => p.id === data.plan);

  if (done) {
    return (
      <main className="card">
        <p className="success">All set, {data.name.trim()}! You joined the {plan.label} plan.</p>
        <button type="button" onClick={restart}>Restart</button>
      </main>
    );
  }

  return (
    <main className="card">
      <h1>Onboarding</h1>

      {/* Step indicator. aria-current tells screen readers which step is active. */}
      <ol className="steps">
        {STEPS.map((label, index) => (
          <li
            key={label}
            className={index === step ? "current" : index < step ? "complete" : ""}
            aria-current={index === step ? "step" : undefined}
          >
            {index + 1}. {label}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        {step === 0 && (
          <>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={Boolean(shown.name)}
              />
              {shown.name && <p className="error" role="alert">{shown.name}</p>}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={Boolean(shown.email)}
              />
              {shown.email && <p className="error" role="alert">{shown.email}</p>}
            </div>
          </>
        )}

        {step === 1 && (
          // A fieldset + legend groups radios for screen readers.
          <fieldset>
            <legend>Choose a plan</legend>
            {PLANS.map((p) => (
              <label key={p.id} className="radio">
                <input
                  type="radio"
                  name="plan"
                  value={p.id}
                  checked={data.plan === p.id}
                  onChange={() => update("plan", p.id)}
                  style={{ width: "auto" }}
                />{" "}
                {p.label} (${p.price})
              </label>
            ))}
            {shown.plan && <p className="error" role="alert">{shown.plan}</p>}
          </fieldset>
        )}

        {step === 2 && (
          <dl className="summary">
            <dt>Name</dt>
            <dd>{data.name.trim()}</dd>
            <dt>Email</dt>
            <dd>{data.email}</dd>
            <dt>Plan</dt>
            <dd>{plan.label} (${plan.price}/month)</dd>
          </dl>
        )}

        <div className="row nav">
          {/* COMMON MISTAKE: a button without type="button" inside a form submits it. */}
          {step > 0 && <button type="button" onClick={back}>Back</button>}
          {/* COMMON MISTAKE: without distinct keys React REUSES this one <button> and just
              flips its type to "submit" while the click is still being handled, so the
              form submits right after the last Next. Different keys = a fresh element. */}
          {step < LAST ? (
            <button key="next" type="button" className="primary" onClick={next}>Next</button>
          ) : (
            <button key="submit" type="submit" className="primary">Submit</button>
          )}
        </div>
      </form>
    </main>
  );
}
