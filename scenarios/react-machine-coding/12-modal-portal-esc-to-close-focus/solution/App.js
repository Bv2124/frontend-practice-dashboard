/**
 * WHAT:  A reusable accessible Modal (portal, Escape, overlay click, focus trap, focus restore).
 * WHY:   "Build a modal" separates people who only style a box from people who know
 *        portals, effect cleanup, keyboard handling and accessibility.
 * HOW:
 *   1. createPortal renders the dialog into document.body.
 *   2. While open, one effect: locks body scroll, saves + moves focus, listens for keys.
 *   3. Its cleanup undoes ALL of it (listener, scroll lock) and restores the focus.
 *   4. The overlay closes on mouse down only if the target is the overlay itself.
 * EDGE CASES: no focusable children, Shift+Tab on the first element, inline onClose
 *             function, StrictMode running the effect twice, unmount while open.
 */
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./styles.css";

// Everything the Tab key can land on inside the dialog.
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Modal({ open, onClose, title, children }) {
  const dialogRef = useRef(null);
  const titleId = useId(); // unique id for aria-labelledby

  // STEP 1: keep the LATEST onClose in a ref.
  // COMMON MISTAKE: putting `onClose` in the effect dependencies. The parent passes a new
  // function every render, so the effect would re-run and steal the focus while typing.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // STEP 2: everything that must happen only WHILE the modal is open.
  useEffect(() => {
    if (!open) return;

    // Remember who had the focus (the "Open modal" button) so we can give it back.
    const previouslyFocused = document.activeElement;

    // Lock page scrolling, remembering the old value.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into the dialog (it has tabIndex=-1 so it can receive focus).
    dialogRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      // STEP 3: focus trap. Analogy: a locked meeting room, Tab loops inside it.
      const dialog = dialogRef.current;
      const nodes = dialog ? Array.from(dialog.querySelectorAll(FOCUSABLE)) : [];
      if (nodes.length === 0) {
        event.preventDefault(); // nothing to focus: stay on the dialog
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", handleKeyDown);

    // STEP 4: cleanup. Undo every side effect, in any order.
    // INTERVIEW TIP: "every effect that changes the outside world needs a cleanup".
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open]);

  if (!open) return null;

  // STEP 5: overlay click. Only when the press STARTED on the overlay (not inside the dialog).
  function handleOverlayMouseDown(event) {
    if (event.target === event.currentTarget) onClose();
  }

  // STEP 6: the portal. COMMON MISTAKE: rendering inline, where a parent with
  // overflow: hidden or a transform can clip the "fixed" overlay.
  return createPortal(
    <div className="overlay" onMouseDown={handleOverlayMouseDown}>
      <div
        ref={dialogRef}
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <button type="button" className="close" aria-label="Close dialog" onClick={onClose}>
          x
        </button>
        <h2 id={titleId}>{title}</h2>
        {children}
      </div>
    </div>,
    document.body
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

  // Inline functions are fine because Modal keeps the latest one in a ref.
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
