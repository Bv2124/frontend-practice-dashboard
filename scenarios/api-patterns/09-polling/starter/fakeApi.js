/**
 * Fake "report generation" API for the polling scenario. No network, only timers.
 * You do not need to edit this file.
 *
 * - startJob(mode) resolves with a job id. mode is "normal", "flaky" or "failing".
 * - getJobStatus(id) resolves after 300 ms with { id, status, progress }.
 *     status is "running" | "done" | "failed". Every call advances the job by 25 %.
 *     "normal"  : running, running, running, done        (4 polls)
 *     "flaky"   : the 2nd poll REJECTS once, then continues like normal
 *     "failing" : the 3rd poll answers status "failed"
 * - getJobStatus keeps a counter, so each poll that really reached the "server" is visible
 *   through getPollCount(id).
 */
const jobs = new Map();
let nextId = 1;

export function startJob(mode = "normal") {
  return new Promise((resolve) => {
    setTimeout(() => {
      const id = nextId++;
      jobs.set(id, { mode, calls: 0, progress: 0 });
      resolve(id);
    }, 200);
  });
}

export function getPollCount(id) {
  return jobs.has(id) ? jobs.get(id).calls : 0;
}

export function getJobStatus(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const job = jobs.get(id);
      if (!job) {
        reject(new Error("Unknown job " + id));
        return;
      }
      job.calls++;
      if (job.mode === "flaky" && job.calls === 2) {
        reject(new Error("Network hiccup"));
        return;
      }
      if (job.mode === "failing" && job.calls === 3) {
        resolve({ id, status: "failed", progress: job.progress });
        return;
      }
      // A rejected call (flaky mode) returns above and does not advance the job.
      job.progress = Math.min(100, job.progress + 25);
      resolve({ id, status: job.progress >= 100 ? "done" : "running", progress: job.progress });
    }, 300);
  });
}
