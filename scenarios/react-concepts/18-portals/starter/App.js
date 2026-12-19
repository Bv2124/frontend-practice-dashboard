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

      {/* This box has overflow: hidden and a React onClick handler. */}
      <div className="clip" onClick={() => setBubbled((n) => n + 1)}>
        <button onClick={() => setOpen(true)}>Open modal</button>
        <Modal open={open} onClose={() => setOpen(false)} title="Hello from a portal">
          <p>Is this clipped? Does clicking here still bubble?</p>
        </Modal>
      </div>
    </main>
  );
}
