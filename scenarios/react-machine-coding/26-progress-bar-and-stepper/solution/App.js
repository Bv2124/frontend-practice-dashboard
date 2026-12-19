/**
 * WHAT:  A checkout stepper with a progress bar, plus a simulated upload progress bar.
 * WHY:   Tests component design (small controlled components), derived state and a
 *        timer effect with cleanup.
 * HOW:
 *   1. App owns the state: `current` step, `upload` percent, `running` flag.
 *   2. The checkout percentage is derived from `current`.
 *   3. The upload runs on setInterval inside an effect; it stops itself at 100.
 * EDGE CASES: Back at step 0, Next at the last step, restart mid-upload, unmount mid-upload.
 */
import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";
import Stepper from "./Stepper";
import "./styles.css";

const STEPS = ["Cart", "Address", "Payment", "Review"];
const LAST = STEPS.length - 1;

export default function App() {
  const [current, setCurrent] = useState(0);
  const [upload, setUpload] = useState(0); // 0..100
  const [running, setRunning] = useState(false);

  // STEP 1: derived values. Nothing here needs its own useState.
  const checkoutPct = (current / LAST) * 100; // 0, 33.3, 66.7, 100 (the bar rounds it)
  // INTERVIEW TIP: deriving `uploading` makes the timer stop itself at 100,
  // with no extra "finished" state to keep in sync.
  const uploading = running && upload < 100;

  // STEP 2: the interval lives in an effect and is cleaned up.
  useEffect(() => {
    if (!uploading) return undefined;
    const id = setInterval(() => {
      // COMMON MISTAKE: setUpload(upload + 5) reads a stale `upload` and gets stuck at 5.
      setUpload((v) => Math.min(100, v + 5));
    }, 200);
    return () => clearInterval(id); // runs when `uploading` flips to false and on unmount
  }, [uploading]);

  function resetUpload() {
    setRunning(false);
    setUpload(0);
  }

  return (
    <main className="card">
      <h1>Checkout</h1>

      <Stepper steps={STEPS} current={current} onStepClick={setCurrent} />
      <ProgressBar label="Checkout progress" value={checkoutPct} />

      <div className="row">
        <button type="button" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}>
          Back
        </button>
        <button
          type="button"
          className="primary"
          onClick={() => setCurrent((c) => Math.min(LAST, c + 1))}
          disabled={current === LAST}
        >
          Next
        </button>
      </div>

      <h2>Upload</h2>
      <ProgressBar label="Upload" value={upload} />
      <div className="row">
        <button
          type="button"
          className="primary"
          onClick={() => setRunning(true)}
          disabled={uploading || upload === 100}
        >
          Start upload
        </button>
        <button type="button" onClick={resetUpload}>Reset upload</button>
      </div>
      {upload === 100 && <p role="status" className="success">Upload complete</p>}
    </main>
  );
}
