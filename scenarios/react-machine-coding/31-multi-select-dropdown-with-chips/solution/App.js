/**
 * WHAT:  A multi-select dropdown. Selected values show as removable chips.
 * WHY:   Tests derived state, immutable updates, outside click handling with
 *        effect cleanup, event bubbling and ARIA keyboard support.
 * HOW:
 *   1. State: selected (array), open (boolean), activeIndex (keyboard highlight).
 *   2. toggle() adds or removes a value without mutating the array.
 *   3. A document mousedown listener (with cleanup) closes the menu on outside click.
 *   4. The trigger follows the ARIA select-only combobox pattern.
 * EDGE CASES: chip x must not toggle the menu, Escape, empty state, wrap-around arrows.
 */
import { useEffect, useId, useRef, useState } from "react";
import "./styles.css";

const OPTIONS = ["React", "TypeScript", "CSS", "Node", "GraphQL", "Testing", "Accessibility", "Performance"];

export default function App() {
  // STEP 1: only the minimum state. Chips and check marks are DERIVED from it.
  const [selected, setSelected] = useState([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);
  const listId = useId(); // unique id for aria-controls

  // STEP 2: close when the user clicks outside.
  // INTERVIEW TIP: "mousedown" fires before blur and click, so it is more reliable than "click".
  useEffect(() => {
    function handleOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    // COMMON MISTAKE: forgetting this. The listener would leak and keep running.
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // STEP 3: immutable toggle. Same idea as ticking and unticking a box.
  function toggle(option) {
    setSelected((list) =>
      list.includes(option) ? list.filter((x) => x !== option) : [...list, option]
    );
  }

  function remove(event, option) {
    // The chip lives inside the trigger. Without this, the click bubbles up
    // and also opens or closes the menu.
    event.stopPropagation();
    setSelected((list) => list.filter((x) => x !== option));
  }

  // STEP 4: keyboard support on the trigger. Focus never leaves it;
  // aria-activedescendant tells screen readers which option is highlighted.
  function onKeyDown(event) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault(); // stop the page from scrolling
        if (!open) setOpen(true);
        else setActiveIndex((i) => (i + 1) % OPTIONS.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) setOpen(true);
        else setActiveIndex((i) => (i - 1 + OPTIONS.length) % OPTIONS.length);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (open) toggle(OPTIONS[activeIndex]);
        else setOpen(true);
        break;
      case "Escape":
        setOpen(false);
        break;
      default:
    }
  }

  return (
    <main className="card">
      <h1>Pick your skills</h1>
      <div className="ms" ref={wrapperRef}>
        <div
          className="trigger"
          role="combobox"
          tabIndex={0}
          aria-label="Skills"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={onKeyDown}
        >
          {selected.length === 0 && <span className="placeholder">Select skills</span>}
          {selected.map((value) => (
            // Key = the value itself (stable and unique). COMMON MISTAKE: index as key.
            <span className="chip" key={value}>
              {value}
              <button type="button" aria-label={`Remove ${value}`} onClick={(e) => remove(e, value)}>
                ×
              </button>
            </span>
          ))}
        </div>

        {open && (
          <ul className="menu" id={listId} role="listbox" aria-multiselectable="true">
            {OPTIONS.map((option, index) => {
              const isSelected = selected.includes(option);
              return (
                <li
                  key={option}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  className={index === activeIndex ? "option active" : "option"}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => toggle(option)}
                >
                  {option}
                  {isSelected && <span aria-hidden="true">✓</span>}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <p className="summary">Selected: {selected.length ? selected.join(", ") : "nothing yet"}</p>
    </main>
  );
}
