import { useEffect, useRef, useState } from "react";
import "./styles.css";

const pad = (n) => String(n).padStart(2, "0");

// TODO: turn milliseconds into "MM:SS". Round UP: Math.ceil(ms / 1000) total seconds.
function formatTime(ms) {
  return "00:00";
}

export default function App() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(5);
  // status is one of: "idle" | "running" | "paused" | "finished"
  const [status, setStatus] = useState("idle");
  const [remaining, setRemaining] = useState(0); // ms left while running / paused
  const [duration, setDuration] = useState(0); // ms the current countdown started with
  const endAt = useRef(0); // absolute timestamp (ms) when the countdown ends

  const configured = (minutes * 60 + seconds) * 1000;
  // Idle shows the configured time, everything else shows what is left.
  const shown = status === "idle" ? configured : remaining;

  // TODO: while status === "running" start setInterval (every 200 ms):
  //   const left = endAt.current - Date.now();
  //   if (left <= 0) { setRemaining(0); setStatus("finished"); } else setRemaining(left);
  // Return a cleanup that clears the interval. Depend on [status].
  useEffect(() => {}, [status]);

  // TODO: remember duration and remaining, set endAt.current = Date.now() + configured, status = "running".
  function start() {}

  // TODO: pause: store the time left and set status "paused".
  //       resume: endAt.current = Date.now() + remaining, status "running".
  function pause() {}
  function resume() {}

  // TODO: back to idle (remaining 0).
  function reset() {}

  // TODO: clamp to the allowed range (0..max) and handle empty / NaN input.
  function clamp(value, max) {
    return 0;
  }

  return (
    <main className="card">
      <h1>Countdown</h1>

      <div className="row">
        <div>
          <label htmlFor="min">Minutes</label>
          {/* TODO: use clamp(e.target.value, 99) and disable while status !== "idle" */}
          <input id="min" type="number" min="0" max="99" value={minutes} onChange={() => {}} />
        </div>
        <div>
          <label htmlFor="sec">Seconds</label>
          {/* TODO: use clamp(e.target.value, 59) and disable while status !== "idle" */}
          <input id="sec" type="number" min="0" max="59" value={seconds} onChange={() => {}} />
        </div>
      </div>

      <p className="display">{formatTime(shown)}</p>
      <progress className="bar" value={shown} max={duration || configured || 1} />

      <div className="row">
        {/* TODO: show Start (idle/finished), Pause (running) or Resume (paused). Start disabled when configured is 0 */}
        <button type="button" className="primary" onClick={start}>Start</button>
        <button type="button" onClick={reset}>Reset</button>
      </div>

      {/* TODO: when status === "finished" show "Time's up!" in an element with role="status" */}
    </main>
  );
}
