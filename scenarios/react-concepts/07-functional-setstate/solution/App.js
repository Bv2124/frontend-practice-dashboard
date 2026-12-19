/**
 * WHAT:  Direct setState vs functional setState, side by side.
 * WHY:   Shows you understand that a render is a snapshot and that state updates
 *        are queued. A very common "predict the output" question.
 * HOW:
 *   1. Direct: setCount(count + 1) x3 reads the same `count` three times.
 *   2. Functional: setCount(c => c + 1) x3 chains the updates.
 *   3. The same difference shows up in delayed updates (setTimeout).
 *   4. Reset puts both back to 0.
 * EDGE CASES: updaters must be pure; use the direct form when the value does
 *             not depend on the previous state.
 */
import { useState } from "react";
import "./styles.css";

export default function App() {
  const [direct, setDirect] = useState(0);
  const [functional, setFunctional] = useState(0);

  // STEP 1: direct form. `direct` is a constant for this render, say 0.
  // COMMON MISTAKE: React queues "set to 1" three times, so the result is 1.
  function directTriple() {
    setDirect(direct + 1);
    setDirect(direct + 1);
    setDirect(direct + 1);
    console.log("1. direct: inside the handler `direct` is still", direct);
  }
  // The closure also remembers the render in which the click happened. Three quick
  // clicks all schedule "set to <same old value> + 1".
  function directLater() {
    setTimeout(() => setDirect(direct + 1), 1000);
  }

  // STEP 2: functional form. React runs the queued updaters in order, feeding
  // each one the result of the previous: 0 -> 1 -> 2 -> 3.
  // Analogy: "add 1 to whatever is on the whiteboard right now".
  function functionalTriple() {
    setFunctional((c) => c + 1);
    setFunctional((c) => c + 1);
    setFunctional((c) => c + 1);
    console.log("2. functional: `functional` in the handler is still", functional, "but the queue has 3 updaters");
  }
  // STEP 3: no closure value is read, so it does not matter when this runs.
  function functionalLater() {
    setTimeout(() => setFunctional((c) => c + 1), 1000);
  }

  function reset() {
    setDirect(0);
    setFunctional(0);
  }

  return (
    <div className="card">
      <h1>Functional setState</h1>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <div className="box bad" style={{ flex: 1 }}>
          <h2>Direct</h2>
          <span className="big">{direct}</span>
          <div className="row">
            <button onClick={directTriple}>+3 in one click</button>
            <button onClick={directLater}>+1 after 1 s</button>
          </div>
        </div>
        <div className="box good" style={{ flex: 1 }}>
          <h2>Functional</h2>
          <span className="big">{functional}</span>
          <div className="row">
            <button onClick={functionalTriple}>+3 in one click</button>
            <button onClick={functionalLater}>+1 after 1 s</button>
          </div>
        </div>
      </div>
      <div className="row">
        <button onClick={reset}>Reset</button>
      </div>
      <p className="muted">Click "+1 after 1 s" three times quickly, then wait.</p>
      {/* INTERVIEW TIP: use the functional form whenever the next state depends on the previous state. */}
    </div>
  );
}
