/**
 * WHAT:  Two identical lists: one uses key={index} (buggy), one uses key={item.id}.
 * WHY:   "Why shouldn't I use the index as a key?" is a classic. A live demo of
 *        input text jumping to the wrong row is the best answer.
 * HOW:
 *   1. Rows hold an UNCONTROLLED input, so the typed text lives in the DOM node.
 *   2. React keeps a DOM node as long as its key stays the same.
 *   3. With index keys, removing the first item re-uses nodes by position.
 *   4. With id keys, each node follows its item.
 * EDGE CASES: index keys are fine for static lists with no row state.
 */
import { useEffect, useRef, useState } from "react";
import "./styles.css";

function Row({ item, onRemove }) {
  // The effect captures `item` from the render in which this row was CREATED.
  // So the unmount log tells you which row React really destroyed.
  useEffect(() => {
    console.log("1. Row mounted:", item.name);
    return () => console.log("2. Row unmounted:", item.name);
    // eslint-disable-next-line
  }, []);

  return (
    <li>
      <strong>{item.name}</strong> <input placeholder="notes" size="8" />{" "}
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

// STEP 1: getKey decides the `key` of every row. Keys must be on the element
// returned by map, and unique among siblings.
function List({ title, items, onRemove, getKey, tone }) {
  return (
    <div className={`box ${tone}`} style={{ flex: 1 }}>
      <h2>{title}</h2>
      <ul>
        {items.map((item, index) => (
          <Row key={getKey(item, index)} item={item} onRemove={onRemove} />
        ))}
      </ul>
    </div>
  );
}

const INITIAL = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Cherry" },
];

export default function App() {
  const [items, setItems] = useState(INITIAL);
  // Ids are created ONCE, when the item is created (never inside render).
  const nextId = useRef(4);

  function addToTop() {
    const id = nextId.current++;
    setItems((list) => [{ id, name: `Item ${id}` }, ...list]);
  }
  function remove(id) {
    setItems((list) => list.filter((item) => item.id !== id));
  }

  return (
    <div className="card" style={{ maxWidth: 760 }}>
      <h1>Index as key</h1>
      <button onClick={addToTop}>Add to top</button>
      <p className="muted">Type a note in "Apple" in both lists, then remove Apple.</p>
      <div className="row" style={{ alignItems: "flex-start" }}>
        {/* COMMON MISTAKE: key = index. Identity follows POSITION, so after a
            removal the typed note stays in row 0 and the wrong row is destroyed.
            Analogy: seat numbers on a train, passengers shift but the coat stays. */}
        <List
          title="Left: key = index (buggy)"
          tone="bad"
          items={items}
          onRemove={remove}
          getKey={(item, index) => index}
        />
        {/* STEP 2: the fix. A stable id from the data follows the item wherever it moves.
            INTERVIEW TIP: if there is no id, create one when the item is created. */}
        <List
          title="Right: key = item.id (correct)"
          tone="good"
          items={items}
          onRemove={remove}
          getKey={(item) => item.id}
        />
      </div>
    </div>
  );
}
