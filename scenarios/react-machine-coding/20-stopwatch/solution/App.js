/**
 * WHAT:  A stopwatch with start/stop, lap and reset.
 * WHY:   Timers are a favourite interview topic: effects, cleanup, stale closures
 *        and derived state all show up in a few lines.
 * HOW:
 *   1. Store WHEN the run started (`startedAt`) and ms from earlier runs (`accumulated`).
 *   2. `elapsed` is derived from the clock, not counted tick by tick (no drift).
 *   3. An effect runs setInterval only while running; its cleanup clears it.
 *   4. Laps are totals; the split is computed at render time.
 * EDGE CASES: stop then start continues, lap while stopped (disabled), reset clears laps,
 *             StrictMode double effect, unmount while running.
 */
import { useEffect, useState } from "react";
import "./styles.css";

// STEP 1: pure formatter. 1234 ms -> "00:01.23".
function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor(ms / 1000) % 60;
  const hundredths = Math.floor((ms % 1000) / 10);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
}

export default function App() {
  const [startedAt, setStartedAt] = useState(null); // timestamp while running, null while stopped
  const [accumulated, setAccumulated] = useState(0); // ms from earlier runs
  const [now, setNow] = useState(0); // the interval only updates this to trigger a re-render
  const [laps, setLaps] = useState([]); // totals, newest first

  const running = startedAt !== null;

  // STEP 2: derived state. Like a referee: start time on a note, subtract when asked.
  // COMMON MISTAKE: setTime(t => t + 10) in setInterval. It drifts and is throttled in
  // background tabs. The clock is the source of truth, the interval is just a nudge.
  const elapsed = accumulated + (running ? now - startedAt : 0);

  // STEP 3: the interval lives in an effect and is cleaned up.
  // INTERVIEW TIP: "effect starts the timer, cleanup stops it" is the whole pattern.
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setNow(Date.now()), 10);
    return () => clearInterval(id); // COMMON MISTAKE: forgetting this stacks timers
  }, [running]);

  // STEP 4: start / stop.
  function toggle() {
    if (running) {
      // Fold the finished run into `accumulated` so the next start continues from here.
      setAccumulated((a) => a + (Date.now() - startedAt));
      setStartedAt(null);
    } else {
      const t = Date.now();
      setNow(t); // avoid one frame of a negative/old `now`
      setStartedAt(t);
    }
  }

  // STEP 5: laps. A new array with the newest first. COMMON MISTAKE: laps.push(...).
  function lap() {
    setLaps((prev) => [elapsed, ...prev]);
  }

  function reset() {
    setStartedAt(null);
    setAccumulated(0);
    setNow(0);
    setLaps([]);
  }

  return (
    <main className="card">
      <h1>Stopwatch</h1>
      {/* role="timer" gives assistive tech a name for this live-updating value. */}
      <p className="display" role="timer">{formatTime(elapsed)}</p>

      <div className="row">
        <button type="button" className="primary" onClick={toggle}>
          {running ? "Stop" : "Start"}
        </button>
        <button type="button" onClick={lap} disabled={!running}>Lap</button>
        <button type="button" onClick={reset} disabled={!running && elapsed === 0 && laps.length === 0}>
          Reset
        </button>
      </div>

      <ol className="laps plain" reversed>
        {laps.map((total, index) => {
          const lapNumber = laps.length - index; // newest first, so count downwards
          const previous = laps[index + 1] ?? 0; // the next entry is the EARLIER lap
          return (
            // The lap number never changes for a given lap, so it is a stable key.
            <li key={lapNumber} className="lap">
              <span>Lap {lapNumber}</span>
              <span>+{formatTime(total - previous)}</span>
              <span className="muted">{formatTime(total)}</span>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
