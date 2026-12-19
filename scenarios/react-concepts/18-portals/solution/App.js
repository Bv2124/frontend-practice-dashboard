import { useState } from "react";
import Modal from "./Modal";
import "./styles.css";

export default function App() {
  const [open, setOpen] = useState(false);
  const [bubbled, setBubbled] = useState(0);

  return (
    <main className="card">
      <h1>Portals</h1>
      <p className="muted">Bubbled clicks seen by the clipped box: {bubbled}</p>

      {/* INTERVIEW TIP: this box has overflow: hidden AND a CSS transform. A transform
          makes position: fixed children relative to the box, so without a portal the
          overlay would be clipped to 60px. The portal escapes that. */}
      {/* STEP 5: this onClick belongs to a React ANCESTOR of the Modal. */}
      <div className="clip" onClick={() => setBubbled((n) => n + 1)}>
        <button onClick={() => setOpen(true)}>Open modal</button>
        <Modal open={open} onClose={() => setOpen(false)} title="Hello from a portal">
          {/* The DOM node of this paragraph is in document.body, not inside .clip.
              Clicking it STILL increments the counter: React events bubble through
              the React tree, not the DOM tree. */}
          <p>Click here: the modal stays open and the counter above goes up.</p>
        </Modal>
      </div>
    </main>
  );
}
