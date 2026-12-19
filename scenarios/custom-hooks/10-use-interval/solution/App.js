import { useState } from "react";
import useInterval from "./useInterval";
import "./styles.css";

// REUSE 1: a counter with pause/resume and a speed selector.
function Counter() {
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(true);
  const [delay, setDelay] = useState(1000);

  // The callback reads `count` directly on purpose.
  // With a stale closure this would get stuck at 1.
  useInterval(() => setCount(count + 1), running ? delay : null);

  return (
    <section className="card">
      <h2>Auto counter</h2>
      <p className="big">{count}</p>
      <div className="row">
        <button onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Resume"}</button>
        <label>
          Speed:{" "}
          <select value={delay} onChange={(e) => setDelay(Number(e.target.value))}>
            <option value={250}>250 ms</option>
            <option value={1000}>1000 ms</option>
            <option value={2000}>2000 ms</option>
          </select>
        </label>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}

// REUSE 2: a clock that updates every second.
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useInterval(() => setNow(new Date()), 1000);
  return (
    <section className="card">
      <h2>Clock</h2>
      <p className="big">{now.toLocaleTimeString()}</p>
    </section>
  );
}

// REUSE 3: a countdown that stops itself by returning `null` as the delay.
function Countdown() {
  const [left, setLeft] = useState(10);
  useInterval(() => setLeft((s) => s - 1), left > 0 ? 1000 : null);
  return (
    <section className="card">
      <h2>Countdown</h2>
      <p className="big">{left > 0 ? left : "Done!"}</p>
      <button onClick={() => setLeft(10)}>Restart</button>
    </section>
  );
}

export default function App() {
  return (
    <main className="app">
      <Counter />
      <Clock />
      <Countdown />
    </main>
  );
}
