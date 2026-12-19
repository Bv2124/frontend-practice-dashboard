import { useEffect, useState } from "react";
import { startJob, getJobStatus } from "./fakeApi";
import "./styles.css";

export default function App() {
  const [mode, setMode] = useState("normal");
  const [jobId, setJobId] = useState(null);
  const [job, setJob] = useState(null); // { status, progress }
  const [polls, setPolls] = useState(0);
  const [message, setMessage] = useState("");

  async function start() {
    setJob(null);
    setPolls(0);
    setMessage("");
    setJobId(await startJob(mode));
  }

  useEffect(() => {
    if (jobId === null) return;

    // BUG: it asks for the status only ONCE.
    // TODO: poll every 1000 ms until status is "done" or "failed".
    // TODO: use a recursive setTimeout (start the next wait AFTER the answer), not setInterval.
    // TODO: stop polling when the component unmounts or jobId changes (cleanup + cancelled flag).
    // TODO: one failed poll is a hiccup: keep going. Stop after 3 failures IN A ROW.
    getJobStatus(jobId)
      .then((next) => {
        setJob(next);
        setPolls((count) => count + 1);
      })
      .catch((err) => setMessage(err.message));
  }, [jobId]);

  const running = jobId !== null && (job === null || job.status === "running");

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
        {message && <p role="alert" className="error">{message}</p>}
      </section>
    </main>
  );
}
