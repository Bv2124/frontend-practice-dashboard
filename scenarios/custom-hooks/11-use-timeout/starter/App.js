import { useState } from "react";
import useTimeout from "./useTimeout";
import "./styles.css";

// REUSE 1: a toast that closes itself after `duration` ms.
// It pauses while the mouse is over it (clear) and restarts when the mouse leaves (reset).
function Toast({ message, duration, onClose }) {
  const { reset, clear } = useTimeout(onClose, duration);
  return (
    <div className="card" onMouseEnter={clear} onMouseLeave={reset}>
      <strong>{message}</strong>
      <p className="muted">Closes in {duration / 1000}s. Hover to keep it open.</p>
      <button onClick={onClose}>Dismiss</button>
    </div>
  );
}

// REUSE 2: a "Saved" badge. The timer is only enabled while the badge is visible
// (delay is null the rest of the time).
function SavedBadge({ visible, onHide }) {
  useTimeout(onHide, visible ? 2000 : null);
  return visible ? <p className="ok">Saved!</p> : <p className="muted">Not saved yet</p>;
}

let nextId = 1;

export default function App() {
  const [toasts, setToasts] = useState([]);
  const [saved, setSaved] = useState(false);

  function addToast() {
    const id = nextId++;
    setToasts((list) => [...list, { id, message: `Notification #${id}` }]);
  }
  function removeToast(id) {
    setToasts((list) => list.filter((t) => t.id !== id));
  }

  return (
    <main className="app">
      <section className="card">
        <h2>Toasts</h2>
        <button onClick={addToast}>Show toast</button>
      </section>
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} duration={3000} onClose={() => removeToast(t.id)} />
      ))}

      <section className="card">
        <h2>Save badge</h2>
        <button onClick={() => setSaved(true)}>Save</button>
        <SavedBadge visible={saved} onHide={() => setSaved(false)} />
      </section>
    </main>
  );
}
