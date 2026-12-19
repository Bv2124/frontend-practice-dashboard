/**
 * WHAT:  A report generator that polls a job status every second until the job finishes,
 *        survives a flaky poll, and stops cleanly when it is done or unmounted.
 * WHY:   Polling is the simplest "live data" technique (long jobs, payment status, build
 *        status). Interviewers look for: no overlapping requests, a stop condition, cleanup,
 *        and a sensible reaction to failures.
 * HOW:
 *   1. When jobId is set, the effect starts a `poll` function.
 *   2. poll awaits the status, updates state, and only THEN schedules the next poll with
 *      setTimeout (recursive timeout instead of setInterval).
 *   3. It stops when status is done or failed, or after 3 failed polls in a row.
 *   4. The cleanup sets `cancelled` and clears the timer.
 * EDGE CASES: unmount while a request is in flight, new job started while polling,
 *             single failed poll (retry), repeated failures (give up), StrictMode.
 */
import { useEffect, useState } from "react";
import { startJob, getJobStatus } from "./fakeApi";
import "./styles.css";

const POLL_INTERVAL_MS = 1000;
const MAX_FAILURES_IN_A_ROW = 3;

export default function App() {
  const [mode, setMode] = useState("normal");
  const [jobId, setJobId] = useState(null);
  const [job, setJob] = useState(null); // { status, progress }
  const [polls, setPolls] = useState(0);
  const [message, setMessage] = useState("");
  const [gaveUp, setGaveUp] = useState(false);

  async function start() {
    setJob(null);
    setPolls(0);
    setMessage("");
    setGaveUp(false);
    setJobId(await startJob(mode));
  }

  useEffect(() => {
    if (jobId === null) return;

    // STEP 1: per effect run state. `let` variables live in this closure, not in React state,
    // because changing them must not re-render.
    let cancelled = false;
    let timer = null;
    let failures = 0;

    // STEP 2: poll = ask, handle the answer, then schedule the NEXT ask.
    // COMMON MISTAKE: setInterval(poll, 1000). If one answer takes longer than a second,
    // requests pile up and answers can arrive out of order. A recursive setTimeout waits.
    async function poll() {
      try {
        const next = await getJobStatus(jobId);
        if (cancelled) return; // the component left while we waited
        failures = 0; // a success resets the "in a row" counter
        setMessage("");
        setJob(next);
        setPolls((count) => count + 1);

        // STEP 3: the stop condition. Without it the polling would never end.
        if (next.status !== "running") return;
      } catch (err) {
        if (cancelled) return;
        failures += 1;
        if (failures >= MAX_FAILURES_IN_A_ROW) {
          setMessage("Gave up after " + failures + " failed attempts: " + err.message);
          setGaveUp(true);
          return;
        }
        // INTERVIEW TIP: one hiccup is normal on mobile networks. Retry, do not fail at once.
        setMessage("Temporary problem (" + err.message + "). Trying again...");
      }
      timer = setTimeout(poll, POLL_INTERVAL_MS);
    }

    poll();

    // STEP 4: cleanup. Analogy: stop calling the pizza shop when you already left the house.
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [jobId]);

  const running = jobId !== null && !gaveUp && (job === null || job.status === "running");

  return (
    <main className="card">
      <h1>Report generator</h1>
      <p className="muted">Start a job, then watch the progress update on its own.</p>

      <label className="row">
        Scenario
        <select value={mode} onChange={(e) => setMode(e.target.value)} disabled={running}>
          <option value="normal">Normal</option>
          <option value="flaky">Flaky network (one poll fails)</option>
          <option value="failing">Job fails on the server</option>
        </select>
      </label>
      <div className="row">
        <button onClick={start} disabled={running}>
          Start job
        </button>
      </div>

      <section className="panel" aria-label="Job status">
        {jobId === null && <p className="muted">No job yet.</p>}
        {jobId !== null && (
          <>
            <p>
              Job #{jobId}: <strong>{job ? job.status : "starting"}</strong> (polls so far: {polls})
            </p>
            <div className="bar" role="progressbar" aria-valuenow={job ? job.progress : 0} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: (job ? job.progress : 0) + "%" }} />
            </div>
          </>
        )}
        {message && (
          <p role="alert" className="error">
            {message}
          </p>
        )}
      </section>
    </main>
  );
}
