import { useState } from "react";
import { ITEMS } from "./data";
import "./styles.css";

// A reusable accordion. It receives data and options as props and owns its open state.
function Accordion({ items, allowMultiple }) {
  // TODO: keep the open ids in state as an array (not one boolean per item).
  const [openIds, setOpenIds] = useState([]);

  // TODO: implement toggle(id).
  //  - if the id is open: remove it
  //  - if closed and allowMultiple: add it
  //  - if closed and single mode: the new array is just [id]
  // Hint: never mutate. Use filter and the spread operator.
  function toggle(id) {}

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div className="accordion-item" key={item.id}>
            <h3>
              {/* TODO: add aria-expanded and aria-controls, and wire onClick to toggle. */}
              <button type="button" className="accordion-trigger">
                {item.title}
                <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
              </button>
            </h3>
            {/* TODO: give the panel an id, role="region" and aria-labelledby, and hide it
                with the `hidden` attribute when it is closed. */}
            <div className="accordion-panel">{item.content}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [allowMultiple, setAllowMultiple] = useState(false);

  return (
    <main className="card">
      <h1>FAQ</h1>
      <label className="toggle">
        <input
          type="checkbox"
          checked={allowMultiple}
          onChange={(e) => setAllowMultiple(e.target.checked)}
        />
        Allow multiple open
      </label>
      <Accordion items={ITEMS} allowMultiple={allowMultiple} />
    </main>
  );
}
