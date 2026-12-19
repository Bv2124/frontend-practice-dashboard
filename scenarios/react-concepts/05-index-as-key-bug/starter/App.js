import { useEffect, useRef, useState } from "react";
import "./styles.css";

// A row with an UNCONTROLLED input: whatever you type lives in the DOM node, not in React state.
function Row({ item, onRemove }) {
  useEffect(() => {
    console.log("1. Row mounted:", item.name);
    return () => console.log("2. Row unmounted:", item.name);
    // The effect captures the item from the render in which the row was created.
    // eslint-disable-next-line
  }, []);

  return (
    <li>
      <strong>{item.name}</strong> <input placeholder="notes" size="8" />{" "}
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
}

// getKey decides what we pass to React as `key` for every row.
function List({ title, items, onRemove, getKey }) {
  return (
    <div className="box" style={{ flex: 1 }}>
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
        <List title="Left: key = index" items={items} onRemove={remove} getKey={(item, index) => index} />
        {/* TODO: this list must use the item id as its key, so notes stay with their item. */}
        <List title="Right: key = ???" items={items} onRemove={remove} getKey={(item, index) => index} />
      </div>
    </div>
  );
}
