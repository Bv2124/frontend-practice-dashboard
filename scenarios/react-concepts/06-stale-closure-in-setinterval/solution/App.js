/**
 * WHAT:  Four clocks that show a stale closure in setInterval and three fixes.
 * WHY:   Stale closures are the #1 hooks bug. Interviewers ask you to explain
 *        WHY the value is stale, not only how to patch it.
 * HOW:
 *   1. StaleClock: effect runs once ([]), the callback keeps count = 0 forever.
 *   2. FunctionalClock: setCount(c => c + 1) needs no closure value.
 *   3. RefClock: a ref always holds the latest count and is read in the interval.
 *   4. DepsClock: [count] recreates the interval whenever count changes.
 * EDGE CASES: always clear the interval in the cleanup function.
 */
import { useEffect, useRef, useState } from "react";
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

// STEP 1: the bug. The effect runs once, so the arrow function below is created
// during render #1, when count was 0. Closure = a backpack packed during render #1.
// COMMON MISTAKE: silencing the lint warning instead of fixing this.
function StaleClock() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log("1. stale tick: closure thinks count =", count);
      setCount(count + 1); // always 0 + 1
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <ClockView title="Stale (bug)" tone="bad" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

// STEP 2: fix #1, functional update. React hands us the latest state, so the
// callback never reads `count` from its closure.
// INTERVIEW TIP: this is the default answer for counters and toggles.
function FunctionalClock() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log("2. functional tick");
      setCount((c) => c + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <ClockView title="Fix 1: functional update" tone="good" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

// STEP 3: fix #2, the "latest ref". A ref object never changes identity, but its
// .current can. We refresh it after every render and read it inside the interval.
// Use this when the interval must READ a value, not only update it.
function RefClock() {
  const [count, setCount] = useState(0);
  const latestCount = useRef(count);

  useEffect(() => {
    latestCount.current = count; // runs after every render (no deps)
  });

  useEffect(() => {
    const id = setInterval(() => {
      console.log("3. ref tick: latest count =", latestCount.current);
      setCount(latestCount.current + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <ClockView title="Fix 2: latest ref" tone="good" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

// STEP 4: fix #3, honest dependencies. The effect re-runs when count changes, so
// the new callback sees the new count. Correct, but the interval restarts every time.
function DepsClock() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("4. deps clock: (re)starting interval at count =", count);
    const id = setInterval(() => setCount(count + 1), 1000);
    return () => clearInterval(id); // without this you would stack intervals
  }, [count]);

  return <ClockView title="Fix 3: deps [count]" tone="good" count={count} onBonus={() => setCount((c) => c + 10)} />;
}

export default function App() {
  return (
    <div className="card">
      <h1>Stale closure</h1>
      <StaleClock />
      <FunctionalClock />
      <RefClock />
      <DepsClock />
    </div>
  );
}
