/**
 * WHAT:  A task list that can be reordered with native HTML5 drag and drop,
 *        plus Move up / Move down buttons for keyboard users.
 * WHY:   Tests event handling, derived UI state, immutable updates and
 *        accessibility awareness, without hiding behind a library.
 * HOW:
 *   1. Keep the list, the dragged id and the hovered id in state.
 *   2. dragstart remembers the id, dragover prevents default so a drop is allowed.
 *   3. drop calls a pure moveItem(list, from, to) that returns a new array.
 *   4. dragend clears highlights (it fires even if the drop was cancelled).
 *   5. Buttons reuse moveItem so the keyboard gets the same feature.
 * EDGE CASES: drop on itself, drop outside the list, first/last item buttons,
 *             off-by-one when moving downward.
 */
import { useState } from "react";
import "./styles.css";

const INITIAL = ["Write code", "Review PR", "Stand-up", "Lunch", "Deploy"].map(
  (label, i) => ({ id: i + 1, label })
);

// STEP 1: a PURE helper. Same input, same output, never touches the old array.
// Analogy: take one card out of a deck, then slide it back in somewhere else.
function moveItem(list, from, to) {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) {
    return list; // nothing to do, keep the same reference so React skips a render
  }
  const next = [...list]; // COMMON MISTAKE: calling splice on `list` mutates state
  const [moved] = next.splice(from, 1); // remove first...
  next.splice(to, 0, moved); // ...then insert at the target index (no off-by-one)
  return next;
}

export default function App() {
  const [items, setItems] = useState(INITIAL);
  // STEP 2: UI state. We store ids, not indexes, so they stay valid after a reorder.
  const [dragId, setDragId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [message, setMessage] = useState(""); // announced to screen readers

  function handleDragStart(event, id) {
    setDragId(id);
    event.dataTransfer.effectAllowed = "move"; // shows the "move" cursor
    // COMMON MISTAKE: Firefox will not start a drag without some data.
    event.dataTransfer.setData("text/plain", String(id));
  }

  function handleDragOver(event, id) {
    // INTERVIEW TIP: without preventDefault the element is not a drop target,
    // so onDrop never fires. This is the #1 drag and drop gotcha.
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (overId !== id) setOverId(id);
  }

  // STEP 3: the drop. Look up both positions by id, then reorder.
  function handleDrop(event, targetId) {
    event.preventDefault();
    if (dragId !== null && dragId !== targetId) {
      const from = items.findIndex((i) => i.id === dragId);
      const to = items.findIndex((i) => i.id === targetId);
      setItems((list) => moveItem(list, from, to));
    }
    handleDragEnd();
  }

  // STEP 4: always clean up. dragend fires on the source even if the user
  // released the mouse outside the list or pressed Escape.
  function handleDragEnd() {
    setDragId(null);
    setOverId(null);
  }

  // STEP 5: keyboard / screen reader path using the same helper.
  function moveBy(index, delta) {
    const to = index + delta;
    setItems((list) => moveItem(list, index, to));
    setMessage(`${items[index].label} moved to position ${to + 1} of ${items.length}`);
  }

  return (
    <main className="card">
      <h1>Today's tasks</h1>
      <ul className="list">
        {items.map((item, index) => {
          const classes = ["item"];
          if (item.id === dragId) classes.push("dragging");
          // Only show the indicator on a different row than the one we hold.
          if (item.id === overId && overId !== dragId) classes.push("over");
          return (
            // COMMON MISTAKE: key={index} breaks after a reorder. Use the id.
            <li
              key={item.id}
              className={classes.join(" ")}
              draggable
              onDragStart={(e) => handleDragStart(e, item.id)}
              onDragOver={(e) => handleDragOver(e, item.id)}
              onDrop={(e) => handleDrop(e, item.id)}
              onDragEnd={handleDragEnd}
            >
              <span className="handle" aria-hidden="true">::</span>
              <span className="label">{item.label}</span>
              <button
                onClick={() => moveBy(index, -1)}
                disabled={index === 0}
                aria-label={`Move ${item.label} up`}
              >
                Up
              </button>
              <button
                onClick={() => moveBy(index, 1)}
                disabled={index === items.length - 1}
                aria-label={`Move ${item.label} down`}
              >
                Down
              </button>
            </li>
          );
        })}
      </ul>
      {/* aria-live: screen readers read the change out loud */}
      <p className="hint" aria-live="polite">
        {message || "Drag a row, or use the buttons."}
      </p>
    </main>
  );
}
