import { useState } from "react";
import "./styles.css";
import { usePrevious } from "./usePrevious";

// Reuse 1: a counter that shows "was X, now Y".
function CounterDemo() {
  const [count, setCount] = useState(0);
  const [clicks, setClicks] = useState(0); // an unrelated state to force re-renders
  const previous = usePrevious(count);

  console.log("1. render: count =", count, "previous =", previous);

  return (
    <section className="card">
      <h2>Counter (reuse 1)</h2>
      <p className="big">{count}</p>
      <p className="muted">Previous render value: {previous === undefined ? "none yet" : previous}</p>
      <div className="row">
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
        <button onClick={() => setCount((c) => c + 5)}>+5</button>
        <button onClick={() => setClicks((c) => c + 1)}>Unrelated re-render ({clicks})</button>
      </div>
      <p className="muted">Press "Unrelated re-render": previous becomes equal to the current value.</p>
    </section>
  );
}

// Reuse 2: a price with a trend arrow.
function PriceTicker() {
  const [price, setPrice] = useState(100);
  const previous = usePrevious(price);

  let trend = "no change";
  if (previous !== undefined && price > previous) trend = "up";
  if (previous !== undefined && price < previous) trend = "down";

  return (
    <section className="card">
      <h2>Price ticker (reuse 2)</h2>
      <p className="big">${price}</p>
      <span className={trend === "down" ? "badge off" : "badge"}>
        {trend === "up" ? "Up" : trend === "down" ? "Down" : "Flat"} (was {previous === undefined ? "n/a" : "$" + previous})
      </span>
      <div className="row">
        <button onClick={() => setPrice((p) => p + 7)}>Price +7</button>
        <button onClick={() => setPrice((p) => p - 4)}>Price -4</button>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>usePrevious demo</h1>
      <CounterDemo />
      <PriceTicker />
    </main>
  );
}
