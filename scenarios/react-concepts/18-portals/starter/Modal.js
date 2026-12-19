import { useEffect } from "react";
// TODO 1: import createPortal from "react-dom"

export default function Modal({ open, onClose, title, children }) {
  // TODO 2: when `open` is true, listen for the Escape key on `document`
  // and call onClose. Remove the listener in the cleanup function.
  useEffect(() => {}, [open, onClose]);

  if (!open) return null;

  // TODO 3: wrap this JSX in createPortal(..., document.body)
  // so it is no longer clipped by the parent. Right now it is clipped.
  return (
    <div className="overlay" onClick={onClose}>
      {/* TODO 4: clicking inside the dialog must NOT close it.
          Hint: stopPropagation here, or compare event.target with event.currentTarget on the overlay. */}
      <div className="modal" role="dialog" aria-modal="true">
        <h2>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
