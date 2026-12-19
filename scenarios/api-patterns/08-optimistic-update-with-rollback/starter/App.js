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

  async function toggle(id) {
    const current = items.find((item) => item.id === id);
    const next = !current.favourite;

    // This version is PESSIMISTIC: nothing changes until the server answers (800 ms).
    // TODO: make it optimistic. Update the item in state FIRST (before awaiting).
    // TODO: if saveFavourite rejects, roll back THIS item to its previous value
    //       and show an error message. Use the functional form setItems(prev => ...).
    // TODO: track which ids are saving and disable that button until it finishes.
    try {
      await saveFavourite(id, next);
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, favourite: next } : item)));
    } catch (err) {
      console.log("save failed", err.message);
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

      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}

      <ul className="plain">
        {items.map((item) => (
          <li key={item.id}>
            <button
              aria-pressed={item.favourite}
              aria-label={`${item.favourite ? "Remove from" : "Add to"} favourites: ${item.title}`}
              onClick={() => toggle(item.id)}
            >
              {item.favourite ? "★" : "☆"}
            </button>
            <span>{item.title}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
