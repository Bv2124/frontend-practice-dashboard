import { useEffect, useState } from "react";
import "./styles.css";

// TODO: format milliseconds as "MM:SS.cc" (see the table in the question).
// Hint: Math.floor(ms / 60000), Math.floor(ms / 1000) % 60, Math.floor((ms % 1000) / 10), padStart(2, "0")
function formatTime(ms) {
  return "00:00.00";
}

export default function App() {
  const [startedAt, setStartedAt] = useState(null); // timestamp while running, null while stopped
  const [accumulated, setAccumulated] = useState(0); // ms from earlier runs
  const [now, setNow] = useState(0); // updated by the interval so React re-renders
  const [laps, setLaps] = useState([]); // list of total times, newest first

  const running = startedAt !== null;

  // TODO: derive elapsed = accumulated + (running ? now - startedAt : 0)
  const elapsed = 0;

  // TODO: while `running`, start setInterval(() => setNow(Date.now()), 10)
  // and RETURN a cleanup that calls clearInterval. Depend on [running].
  useEffect(() => {}, [running]);

  // TODO: start -> setNow(Date.now()) and setStartedAt(Date.now())
  //       stop  -> add (Date.now() - startedAt) to accumulated and set startedAt to null
  function toggle() {}

  // TODO: add `elapsed` to the FRONT of the laps array (do not use push).
  function lap() {}

  // TODO: stop everything, zero the time and clear laps.
  function reset() {}

  return (
    <main className="card">
      <h1>Stopwatch</h1>
      <p className="display" role="timer">{formatTime(elapsed)}</p>

      <div className="row">
        <button type="button" className="primary" onClick={toggle}>
          {running ? "Stop" : "Start"}
        </button>
        {/* TODO: Lap only while running; Reset only when there is something to reset */}
        <button type="button" onClick={lap}>Lap</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>

      {/* TODO: render laps: "Lap N", split time (this lap minus the previous one) and total */}
      <ol className="laps plain" reversed></ol>
    </main>
  );
}
