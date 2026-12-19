import { useState } from "react";
import "./styles.css";

const INITIAL = ["Write code", "Review PR", "Stand-up", "Lunch", "Deploy"].map(
  (label, i) => ({ id: i + 1, label })
);

// TODO: write a PURE helper moveItem(list, from, to) that returns a NEW array.
// Hint: copy with [...list], splice the item out, splice it back in at `to`.
function moveItem(list, from, to) {
  return list;
}

export default function App() {
  const [items, setItems] = useState(INITIAL);
  // TODO: add state for the id being dragged (`dragId`) and the id under the pointer (`overId`).

  // TODO: onDragStart: remember the dragged id. Hint: event.dataTransfer.setData("text/plain", id)
  //       is needed for Firefox, and effectAllowed = "move" gives the right cursor.
  function handleDragStart(event, id) {}

  // TODO: onDragOver: call event.preventDefault() or the drop is refused. Remember the hovered id.
  function handleDragOver(event, id) {}

  // TODO: onDrop: find both indexes with findIndex, call moveItem, store the result, clear highlights.
  function handleDrop(event, id) {}

  // TODO: onDragEnd: clear dragId and overId (fires even when the drop was cancelled).
  function handleDragEnd() {}

  // TODO: keyboard support. Move the item at `index` by `delta` (-1 or +1) using moveItem.
  function moveBy(index, delta) {}

  return (
    <main className="card">
      <h1>Today's tasks</h1>
      <ul className="list">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="item"
            draggable
            onDragStart={(e) => handleDragStart(e, item.id)}
            onDragOver={(e) => handleDragOver(e, item.id)}
            onDrop={(e) => handleDrop(e, item.id)}
            onDragEnd={handleDragEnd}
          >
            <span className="handle" aria-hidden="true">::</span>
            <span className="label">{item.label}</span>
            {/* TODO: disable Up on the first row and Down on the last row */}
            <button onClick={() => moveBy(index, -1)} aria-label={`Move ${item.label} up`}>Up</button>
            <button onClick={() => moveBy(index, 1)} aria-label={`Move ${item.label} down`}>Down</button>
          </li>
        ))}
      </ul>
      <p className="hint">Drag a row, or use the buttons.</p>
    </main>
  );
}
