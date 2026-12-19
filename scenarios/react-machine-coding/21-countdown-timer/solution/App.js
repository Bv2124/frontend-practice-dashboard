/**
 * WHAT:  A countdown timer with start, pause/resume, reset and a "Time's up!" state.
 * WHY:   Combines a small state machine, effects with cleanup, refs and time maths.
 *        Interviewers watch for drift, stale closures and leaked intervals.
 * HOW:
 *   1. `status` (idle | running | paused | finished) + `remaining` ms are the state.
 *   2. The absolute end time lives in a ref (`endAt`), not in state.
 *   3. An effect ticks an interval only while running and clears it in the cleanup.
 *   4. Each tick shows `endAt - now`, so late ticks never add up as drift.
 * EDGE CASES: 00:00 start, pause/resume, hitting zero, clamped inputs, unmount while running.
 */
import { useEffect, useRef, useState } from "react";
import "./styles.css";

const pad = (n) => String(n).padStart(2, "0");

// Round UP so 0.4 s left still shows 00:01 and 00:00 appears exactly at the end.
function formatTime(ms) {
  const total = Math.ceil(ms / 1000);
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

// Turn the raw input text into an integer between 0 and max. "" and "abc" become 0.
function clamp(value, max) {
  const n = parseInt(value, 10);
  if (Number.isNaN(n)) return 0;
  return Math.min(Math.max(n, 0), max);
}

export default function App() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(5);
  // STEP 1: one status value instead of isRunning / isPaused / isDone booleans.
  const [status, setStatus] = useState("idle");
  const [remaining, setRemaining] = useState(0); // ms
  const [duration, setDuration] = useState(0); // ms the countdown started with (progress bar)
  // A ref is right here: the interval needs the value, but changing it need not re-render.
  const endAt = useRef(0);

  const configured = (minutes * 60 + seconds) * 1000;
  const shown = status === "idle" ? configured : remaining;

  // STEP 2: the interval lives in an effect that depends on status only.
  // INTERVIEW TIP: "subtract the clock, not 1" keeps the countdown accurate.
  useEffect(() => {
    if (status !== "running") return undefined;
    const id = setInterval(() => {
      const left = endAt.current - Date.now();
      if (left <= 0) {
        setRemaining(0);
        setStatus("finished"); // changing status runs the cleanup below
      } else {
        setRemaining(left);
      }
    }, 200);
    // COMMON MISTAKE: no cleanup means a second interval after every Resume.
    return () => clearInterval(id);
  }, [status]);

  // STEP 3: transitions.
  function start() {
    endAt.current = Date.now() + configured;
    setDuration(configured);
    setRemaining(configured);
    setStatus("running");
  }

  function pause() {
    // Freeze exactly what is left right now.
    setRemaining(Math.max(0, endAt.current - Date.now()));
    setStatus("paused");
  }

  function resume() {
    endAt.current = Date.now() + remaining; // new end time from the frozen value
    setStatus("running");
  }

  function reset() {
    setStatus("idle");
    setRemaining(0);
  }

  const idle = status === "idle" || status === "finished";

  return (
    <main className="card">
      <h1>Countdown</h1>

      <div className="row">
        <div>
          <label htmlFor="min">Minutes</label>
          <input
            id="min"
            type="number"
            min="0"
            max="99"
            value={minutes}
            disabled={status !== "idle"}
            onChange={(e) => setMinutes(clamp(e.target.value, 99))}
          />
        </div>
        <div>
          <label htmlFor="sec">Seconds</label>
          <input
            id="sec"
            type="number"
            min="0"
            max="59"
            value={seconds}
            disabled={status !== "idle"}
            onChange={(e) => setSeconds(clamp(e.target.value, 59))}
          />
        </div>
      </div>

      <p className="display">{formatTime(shown)}</p>
      {/* <progress> is native, accessible and needs no extra ARIA. */}
      <progress className="bar" value={shown} max={duration || configured || 1} aria-label="Time left" />

      <div className="row">
        {status === "running" && (
          <button type="button" className="primary" onClick={pause}>Pause</button>
        )}
        {status === "paused" && (
          <button type="button" className="primary" onClick={resume}>Resume</button>
        )}
        {idle && (
          <button type="button" className="primary" onClick={start} disabled={configured === 0}>
            Start
          </button>
        )}
        <button type="button" onClick={reset}>Reset</button>
      </div>

      {/* role="status" is a polite live region: screen readers announce it when it appears. */}
      {status === "finished" && <p role="status" className="success">Time's up!</p>}
    </main>
  );
}
