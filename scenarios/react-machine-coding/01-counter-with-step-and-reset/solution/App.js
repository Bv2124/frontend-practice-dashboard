/**
 * WHAT:  A counter with an adjustable step and a reset button.
 * WHY:   The classic warm-up. It tests useState, controlled inputs and event handlers.
 * HOW:
 *   1. Keep `count` and `step` in state.
 *   2. Make the input controlled (value comes from state).
 *   3. Update count with a functional update so it never uses a stale value.
 *   4. Reset puts both states back to their defaults.
 * EDGE CASES: empty input (NaN), negative step, very large numbers.
 */
import { useState } from "react";
import "./styles.css";

export default function App() {
  // STEP 1: state. `useState` is a scoreboard React remembers between renders.
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // STEP 2: handlers.
  // COMMON MISTAKE: setCount(count + step) twice in a row only adds once,
  // because both calls read the same old `count`. The functional form is safe.
  function increment() {
    setCount((c) => c + step);
  }
  function decrement() {
    setCount((c) => c - step);
  }
  function reset() {
    setCount(0);
    setStep(1);
  }

  // STEP 3: read the input safely.
  // COMMON MISTAKE: event.target.value is a STRING. "5" + 1 would be "51".
  function onStepChange(event) {
    const value = Number(event.target.value);
    // Number("") is 0 and Number("abc") is NaN, so fall back to 1 for NaN.
    setStep(Number.isNaN(value) ? 1 : value);
  }

  return (
    <main className="card">
      <h1>Counter</h1>
      <p className="count">{count}</p>

      <label>
        Step:{" "}
        {/* INTERVIEW TIP: "controlled input" = React state is the single source of truth. */}
        <input type="number" value={step} onChange={onStepChange} />
      </label>

      <div className="row">
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
    </main>
  );
}
