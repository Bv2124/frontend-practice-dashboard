/**
 * WHAT:  A modal dialog rendered with a React portal into document.body.
 * WHY:   Interviewers ask about portals to see if you understand the difference
 *        between DOM position and React tree position (events, context).
 * HOW:
 *   1. Return null when closed.
 *   2. createPortal(jsx, document.body) moves the DOM output out of the clipped parent.
 *   3. A keydown listener (added in useEffect, removed in cleanup) closes on Escape.
 *   4. The overlay closes on click, but only when the click is on the overlay itself.
 * EDGE CASES: listener leak on unmount, clicks inside the dialog, SSR (no document),
 *             focus management (mention, not implemented here).
 */
import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ open, onClose, title, children }) {
  // STEP 1: Escape key. Only listen while the modal is open.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    // COMMON MISTAKE: no cleanup means one extra listener per open/close.
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // STEP 2: render nothing when closed.
  if (!open) return null;

  // STEP 3: portal. Analogy: call forwarding. Same phone number (React parent),
  // but the phone that rings (DOM node) is somewhere else.
  return createPortal(
    <div
      className="overlay"
      onClick={(event) => {
        // STEP 4: only close when the overlay itself was clicked.
        // Clicks inside the dialog have event.target = a child, so they are ignored.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <h2>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}
