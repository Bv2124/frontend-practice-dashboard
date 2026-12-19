import { useState } from "react";
import "./styles.css";

const OPTIONS = ["React", "TypeScript", "CSS", "Node", "GraphQL", "Testing", "Accessibility", "Performance"];

export default function App() {
  // TODO: turn `selected` into state: const [selected, setSelected] = useState([]);
  const selected = [];
  const [open, setOpen] = useState(false);
  // TODO: add `activeIndex` state for keyboard navigation (start at 0).
  // TODO: add a ref on the wrapper and an effect that closes the list on an outside mousedown.
  //       Remember to remove the listener in the cleanup function.

  // TODO: toggle(option): add it if missing, remove it if present (new array, no push).
  function toggle(option) {}

  // TODO: remove(event, option) for the chip x button.
  // Hint: event.stopPropagation() so the click does not also toggle the menu.
  function remove(event, option) {}

  // TODO: onKeyDown for the trigger: ArrowDown/ArrowUp change activeIndex, Enter/Space toggle, Escape closes.
  function onKeyDown(event) {}

  return (
    <main className="card">
      <h1>Pick your skills</h1>
      <div className="ms">
        {/* TODO: add role="combobox", aria-expanded, aria-controls and aria-activedescendant */}
        <div className="trigger" tabIndex={0} onClick={() => setOpen(!open)} onKeyDown={onKeyDown}>
          {selected.length === 0 && <span className="placeholder">Select skills</span>}
          {/* TODO: render one chip per selected value with a remove button */}
        </div>

        {open && (
          // TODO: aria-multiselectable="true"
          <ul className="menu" role="listbox">
            {OPTIONS.map((option) => (
              // TODO: aria-selected, active class, check mark for selected options
              <li key={option} className="option" role="option" onClick={() => toggle(option)}>
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="summary">Selected: {selected.length ? selected.join(", ") : "nothing yet"}</p>
    </main>
  );
}
