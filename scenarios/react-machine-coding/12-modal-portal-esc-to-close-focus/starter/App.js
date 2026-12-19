import { useState } from "react";
import "./styles.css";

// TODO: render the dialog through createPortal(..., document.body)
// (import { createPortal } from "react-dom").
// TODO: add the ARIA attributes: role="dialog", aria-modal="true", aria-labelledby.
// TODO: Escape key to close (useEffect + document keydown listener + cleanup).
// TODO: focus management: focus the dialog on open, restore focus to the opener on close,
//       and keep Tab inside the dialog (focus trap).
// TODO: lock body scrolling while open.
function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="overlay">
      <div className="dialog">
        <button type="button" className="close" aria-label="Close" onClick={onClose}>
          x
        </button>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [lastAction, setLastAction] = useState("none");

  function save(event) {
    event.preventDefault();
    setLastAction("saved");
    setOpen(false);
  }

  function cancel() {
    setLastAction("cancelled");
    setOpen(false);
  }

  return (
    <main className="card">
      <h1>Modal demo</h1>
      <p>Lots of page content here so the page can scroll behind the modal.</p>
      <button type="button" onClick={() => setOpen(true)}>
        Open modal
      </button>
      <p className="muted">Last action: {lastAction}</p>

      <Modal open={open} onClose={cancel} title="Edit profile">
        <form onSubmit={save}>
          <label>
            Name
            <input type="text" defaultValue="Ada Lovelace" />
          </label>
          <label>
            Email
            <input type="email" defaultValue="ada@example.com" />
          </label>
          <div className="actions">
            <button type="button" onClick={cancel}>
              Cancel
            </button>
            <button type="submit" className="primary">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </main>
  );
}
