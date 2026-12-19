import { useRef, useState } from "react";
import "./styles.css";
import { useOnClickOutside } from "./useOnClickOutside";

// Reuse 1: a dropdown that closes when you press outside of it.
function Dropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setOpen(false));

  return (
    <section className="card">
      <h2>Dropdown (reuse 1)</h2>
      {/* The trigger is inside the ref, so its own click is never "outside". */}
      <div className="dropdown" ref={ref}>
        <button onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Menu"}</button>
        {open && (
          <div className="menu">
            <div>Profile</div>
            <div>Settings</div>
            <div>Log out</div>
          </div>
        )}
      </div>
      <p className="muted">Open the menu, then press anywhere else on the page.</p>
    </section>
  );
}

// Reuse 2: a modal that closes when you press the dark backdrop.
function Modal({ onClose }) {
  const ref = useRef(null);
  useOnClickOutside(ref, onClose);
  return (
    <div className="modal-backdrop">
      <div className="modal" ref={ref}>
        <p>Press outside this box to close me.</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <section className="card">
      <h2>Modal (reuse 2)</h2>
      {/* mousedown of the opening click already happened before the modal mounts */}
      <button onClick={() => setOpen(true)}>Open modal</button>
      {open && <Modal onClose={() => setOpen(false)} />}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useOnClickOutside demo</h1>
      <Dropdown />
      <ModalDemo />
    </main>
  );
}
