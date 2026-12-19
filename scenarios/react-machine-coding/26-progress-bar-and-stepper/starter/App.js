import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";
import Stepper from "./Stepper";
import "./styles.css";

const STEPS = ["Cart", "Address", "Payment", "Review"];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [upload, setUpload] = useState(0); // 0..100
  const [running, setRunning] = useState(false);

  // TODO: derive the checkout percentage: current / (STEPS.length - 1) * 100
  const checkoutPct = 0;

  // TODO: derive `uploading = running && upload < 100` so the timer stops itself at 100.
  const uploading = false;

  // TODO: while `uploading`, run setInterval every 200 ms with setUpload(v => Math.min(100, v + 5)).
  // Return a cleanup that clears the interval. Depend on [uploading].
  useEffect(() => {}, [uploading]);

  return (
    <main className="card">
      <h1>Checkout</h1>

      <Stepper steps={STEPS} current={current} onStepClick={setCurrent} />
      <ProgressBar label="Checkout progress" value={checkoutPct} />

      <div className="row">
        {/* TODO: Back and Next change `current` (never below 0 or above the last step), disabled at the ends */}
        <button type="button">Back</button>
        <button type="button" className="primary">Next</button>
      </div>

      <h2>Upload</h2>
      <ProgressBar label="Upload" value={upload} />
      <div className="row">
        {/* TODO: Start upload sets running to true (disabled while uploading); Reset upload sets 0 and stops */}
        <button type="button" className="primary">Start upload</button>
        <button type="button">Reset upload</button>
      </div>
      {/* TODO: show "Upload complete" when upload is 100 */}
    </main>
  );
}
