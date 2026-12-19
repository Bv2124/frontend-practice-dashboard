/**
 * WHAT:  A 200 row checklist where ticking one row re-renders only that row, and
 *        typing in an unrelated input re-renders no rows at all.
 * WHY:   "How do you stop a list from re-rendering?" is a very common performance
 *        question. It checks memo, referential equality and immutable updates.
 * HOW:
 *   1. Wrap Row in React.memo so React compares old and new props before rendering.
 *   2. Make the toggle handler stable with useCallback + a functional state update.
 *   3. Pass the row id as data; the row calls onToggle(id).
 *   4. Update immutably: only the clicked item becomes a new object.
 * EDGE CASES: a new function or object prop silently defeats memo; mutating the
 *             item makes the row look unchanged; StrictMode doubles dev renders.
 */
import { memo, useCallback, useRef, useState } from "react";
import "./styles.css";

// 200 rows of data, built once outside the component.
const INITIAL_ITEMS = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  label: `Task ${i + 1}`,
  done: false,
}));

// STEP 1: memo. Analogy: a receptionist who ignores an envelope identical to
// yesterday's. Props are compared with Object.is, one by one.
const Row = memo(function Row({ id, label, done, onToggle }) {
  // Demo only: counting renders by mutating a ref during render.
  const renders = useRef(0);
  renders.current += 1;

  return (
    <li className={done ? "on" : ""}>
      <label>
        <input type="checkbox" checked={done} onChange={() => onToggle(id)} /> {label}
      </label>
      <span className="badge">{renders.current}</span>
    </li>
  );
});

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  // Unrelated state. Typing here re-renders App, but should NOT re-render rows.
  const [note, setNote] = useState("");

  // STEP 2: a stable handler.
  // COMMON MISTAKE: useCallback(..., [items]) changes on every toggle, so every
  // memo row would still re-render. The functional update removes that dependency.
  const handleToggle = useCallback((id) => {
    // STEP 3: immutable update. Only the matching item gets a new object; the
    // others keep their reference, so memo skips them.
    // COMMON MISTAKE: item.done = !item.done mutates and memo would miss the change.
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
    console.log("1. toggled row", id);
  }, []);

  const selected = items.filter((item) => item.done).length;

  return (
    <main className="card">
      <h1>Checklist ({selected} selected)</h1>

      <label>
        Note:{" "}
        <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="type here" />
      </label>
      <p className="muted">
        Typing re-renders App, but the badges must stay the same. In dev, StrictMode renders twice.
      </p>

      <ul className="list">
        {items.map((item) => (
          // INTERVIEW TIP: stable props = id, label, done (primitives) and handleToggle (memoised).
          // Nothing created inline, so memo can do its job. The key is the stable id.
          <Row
            key={item.id}
            id={item.id}
            label={item.label}
            done={item.done}
            onToggle={handleToggle}
          />
        ))}
      </ul>
    </main>
  );
}
