/**
 * WHAT:  A favourites list with an OPTIMISTIC update: the star changes instantly, the
 *        request runs in the background, and a failed request rolls the star back.
 * WHY:   Optimistic UI is how apps feel fast. Interviewers want to see the three parts:
 *        update first, confirm or roll back later, and tell the user when it failed.
 * HOW:
 *   1. Remember the previous value, then update the item in state immediately.
 *   2. Mark the id as "saving" (disables its button, avoids overlapping requests).
 *   3. Await the request. On success there is nothing more to do (UI is already right).
 *   4. On failure restore the previous value of THAT item and show an error.
 * EDGE CASES: server failure, rapid double clicks, two different items saving at once
 *             (rollback must not touch the other item), error message cleared on retry.
 */
import { useState } from "react";
import { saveFavourite, setServerFailing } from "./fakeApi";
import "./styles.css";

const INITIAL_ITEMS = [
  { id: 1, title: "Learn closures", favourite: false },
  { id: 2, title: "Understand the event loop", favourite: true },
  { id: 3, title: "Item 3 (the server always rejects this one)", favourite: false },
  { id: 4, title: "Practise Promise.all", favourite: false },
];

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [message, setMessage] = useState("");
  // A Set of ids that are being saved. Stored as an array so React sees a new value each time.
  const [savingIds, setSavingIds] = useState([]);

  // Helper: change one item without touching the others (no mutation).
  function setFavourite(id, favourite) {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, favourite } : item)));
  }

  async function toggle(id) {
    const current = items.find((item) => item.id === id);
    const previous = current.favourite; // STEP 1: remember what to go back to
    const next = !previous;

    setMessage("");

    // STEP 2: optimistic update. The user sees the new star right now.
    // Analogy: you hand over the money and the cashier says "done" before the card machine beeps.
    setFavourite(id, next);
    setSavingIds((prev) => [...prev, id]);

    try {
      // STEP 3: confirm with the server in the background.
      await saveFavourite(id, next);
    } catch (err) {
      // STEP 4: roll back ONLY this item to its previous value.
      // COMMON MISTAKE: restoring a snapshot of the whole list. If another item was changed
      // meanwhile, that snapshot would silently undo the other change too.
      setFavourite(id, previous);
      setMessage(`${err.message}. Your change was undone.`);
    } finally {
      // INTERVIEW TIP: `finally` runs for success AND failure, so the button never stays stuck.
      setSavingIds((prev) => prev.filter((savingId) => savingId !== id));
    }
  }

  return (
    <main className="card">
      <h1>Favourites</h1>
      <p className="muted">Click a star. The server takes 800 ms and may fail.</p>

      <label className="row">
        <input type="checkbox" onChange={(e) => setServerFailing(e.target.checked)} />
        Make the server fail
      </label>

      {/* role="alert" makes screen readers announce the failure. */}
      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}

      <ul className="plain">
        {items.map((item) => {
          const saving = savingIds.includes(item.id);
          return (
            <li key={item.id}>
              <button
                aria-pressed={item.favourite}
                aria-busy={saving}
                aria-label={`${item.favourite ? "Remove from" : "Add to"} favourites: ${item.title}`}
                // Disabled while saving: two overlapping requests for one item could finish
                // in any order and leave the star different from the server.
                disabled={saving}
                onClick={() => toggle(item.id)}
              >
                {item.favourite ? "★" : "☆"}
              </button>
              <span>{item.title}</span>
              {saving && <span className="muted">saving...</span>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
