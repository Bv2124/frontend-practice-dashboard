import { useEffect, useState } from "react";
import "./styles.css";

// Presentational helper: shows a title, a count and a manual +10 button.
function ClockView({ title, count, onBonus, tone }) {
  return (
    <div className={`box ${tone}`}>
      <h2>{title}</h2>
      <span className="big">{count}</span>{" "}
      <button onClick={onBonus}>+10</button>
    </div>
  );
}

// BUGGY: the interval only ever sees the count of the first render (0).
function StaleClock() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log("1. stale tick: closure thinks count =", count);
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <ClockView title="Stale" tone="bad" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

// TODO: this is a copy of the buggy clock. Fix it with a functional update so the
// +10 button and the ticks work together.
function FixedClock() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log("2. fixed tick: closure thinks count =", count);
      setCount(count + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <ClockView title="Fixed" tone="good" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

// TODO (bonus): add a third clock that keeps the latest count in a ref
// (update the ref in an effect without deps) and reads ref.current in the interval.

export default function App() {
  return (
    <div className="card">
      <h1>Stale closure</h1>
      <StaleClock />
      <FixedClock />
    </div>
  );
}
