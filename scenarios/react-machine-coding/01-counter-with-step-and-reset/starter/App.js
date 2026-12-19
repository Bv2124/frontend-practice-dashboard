import { useState } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);
  // TODO: add a `step` state (default 1). Hint: the input gives you a string.

  // TODO: implement increment, decrement and reset.
  // Hint: use the functional form setCount(c => c + step).
  function increment() {}
  function decrement() {}
  function reset() {}

  return (
    <main className="card">
      <h1>Counter</h1>
      <p className="count">{count}</p>

      <label>
        Step:{" "}
        {/* TODO: make this a controlled input (value + onChange) */}
        <input type="number" defaultValue={1} />
      </label>

      <div className="row">
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
    </main>
  );
}
