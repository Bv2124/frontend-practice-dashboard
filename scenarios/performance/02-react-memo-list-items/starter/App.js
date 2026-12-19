import { useRef, useState } from "react";
import "./styles.css";

const INITIAL_ITEMS = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  label: `Task ${i + 1}`,
  done: false,
}));

// TODO: wrap Row in React.memo (import { memo } from "react").
// Hint: a memo component only skips renders when ALL its props keep the same reference.
function Row({ id, label, done, onToggle }) {
  // Demo only: counts how many times this row rendered.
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
}

export default function App() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [note, setNote] = useState("");

  // TODO: make this handler stable with useCallback and a functional update.
  // Hint: setItems(prev => prev.map(...)) means you do not need `items` as a dependency.
  function handleToggle(id) {
    const item = items.find((i) => i.id === id);
    item.done = !item.done; // TODO: this mutates state. Replace with an immutable update.
    setItems([...items]);
  }

  const selected = items.filter((item) => item.done).length;

  return (
    <main className="card">
      <h1>Checklist ({selected} selected)</h1>

      <label>
        Note: <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="type here" />
      </label>
      <p className="muted">Typing should NOT change any badge. Ticking a row should change only its own.</p>

      <ul className="list">
        {items.map((item) => (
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
