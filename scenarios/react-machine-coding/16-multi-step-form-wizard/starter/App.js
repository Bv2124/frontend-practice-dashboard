import { useState } from "react";
import "./styles.css";

const STEPS = ["Account", "Plan", "Confirm"];
const PLANS = [
  { id: "free", label: "Free", price: 0 },
  { id: "pro", label: "Pro", price: 9 },
  { id: "team", label: "Team", price: 29 },
];
const EMPTY = { name: "", email: "", plan: "" };

// TODO: return an errors object for the given step only.
// step 0: name required, email must look like a@b.c
// step 1: plan required ("Choose a plan")
// step 2: nothing to validate
function validateStep(step, data) {
  return {};
}

export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(EMPTY);
  const [attempted, setAttempted] = useState(false);
  const [done, setDone] = useState(false);

  const errors = validateStep(step, data);

  function update(field, value) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  // TODO: if errors exist, set attempted = true and stop.
  // Otherwise go to the next step and reset attempted to false.
  function next() {}

  // TODO: go back one step (never below 0) and reset attempted.
  function back() {}

  // TODO: finish the wizard (setDone) and implement restart() to reset everything.
  function handleSubmit(event) {
    event.preventDefault();
  }
  function restart() {}

  const plan = PLANS.find((p) => p.id === data.plan);

  if (done) {
    return (
      <main className="card">
        <p className="success">All set, {data.name}! You joined the {plan?.label} plan.</p>
        <button type="button" onClick={restart}>Restart</button>
      </main>
    );
  }

  return (
    <main className="card">
      <h1>Onboarding</h1>

      {/* TODO: highlight the current step and add aria-current="step" to it */}
      <ol className="steps">
        {STEPS.map((label, index) => (
          <li key={label}>{index + 1}. {label}</li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        {step === 0 && (
          <>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" value={data.name} onChange={(e) => update("name", e.target.value)} />
              {/* TODO: show errors.name when attempted */}
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" value={data.email} onChange={(e) => update("email", e.target.value)} />
              {/* TODO: show errors.email when attempted */}
            </div>
          </>
        )}

        {step === 1 && (
          <fieldset>
            <legend>Choose a plan</legend>
            {/* TODO: render one radio per plan (checked when data.plan === plan.id) */}
            {/* TODO: show errors.plan when attempted */}
          </fieldset>
        )}

        {step === 2 && (
          <dl>
            {/* TODO: show name, email and the plan with its price */}
          </dl>
        )}

        <div className="row nav">
          {/* TODO: hide Back on the first step */}
          <button type="button" onClick={back}>Back</button>
          {/* TODO: show Next on steps 0 and 1, and a submit button on the last step */}
          <button type="button" className="primary" onClick={next}>Next</button>
        </div>
      </form>
    </main>
  );
}
