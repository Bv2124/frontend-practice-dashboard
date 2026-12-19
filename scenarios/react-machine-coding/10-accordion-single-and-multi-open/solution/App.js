/**
 * WHAT:  A reusable accordion with a single-open and a multi-open mode.
 * WHY:   Small but revealing: it tests state shape, immutable updates, component props
 *        and accessibility (buttons, aria-expanded, regions).
 * HOW:
 *   1. The only state is `openIds`, an array of the ids that are open.
 *   2. toggle(id) removes the id, or adds it (multi) / replaces the list with it (single).
 *   3. In single mode we only trust the FIRST id, so switching modes is always valid.
 *   4. ARIA: heading > button[aria-expanded, aria-controls] + region[hidden].
 * EDGE CASES: all closed, switching multi -> single with several open, keyboard use.
 */
import { useState } from "react";
import { ITEMS } from "./data";
import "./styles.css";

function Accordion({ items, allowMultiple }) {
  // STEP 1: state = a list of open ids. A boolean per item would not scale.
  // Analogy: a filing cabinet. Single mode = a lock lets only one drawer open.
  const [openIds, setOpenIds] = useState([]);

  // STEP 2: derive what is really open. Switching from multi to single leaves several
  // ids in state, but in single mode only the first one counts. No effect needed.
  // (Switching back to multi re-opens them, which is a harmless bonus.)
  // COMMON MISTAKE: fixing this with useEffect + setState. Derive it instead.
  const effectiveOpenIds = allowMultiple ? openIds : openIds.slice(0, 1);

  // STEP 3: toggle without mutating anything.
  function toggle(id) {
    const isOpen = effectiveOpenIds.includes(id);
    if (isOpen) {
      setOpenIds(effectiveOpenIds.filter((openId) => openId !== id));
    } else {
      setOpenIds(allowMultiple ? [...effectiveOpenIds, id] : [id]);
    }
  }

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = effectiveOpenIds.includes(item.id);
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;
        return (
          <div className="accordion-item" key={item.id}>
            {/* STEP 4: accessibility. The button lives inside a heading so screen reader
                users can jump between headings. */}
            <h3>
              <button
                type="button"
                id={triggerId}
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                {item.title}
                {/* Decorative icon: hidden from assistive technology. */}
                <span aria-hidden="true">{isOpen ? "-" : "+"}</span>
              </button>
            </h3>
            {/* INTERVIEW TIP: `hidden` removes the closed panel from the accessibility tree
                and from the tab order. CSS height: 0 alone does not. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="accordion-panel"
              hidden={!isOpen}
            >
              {item.content}
            </div>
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
      {/* The parent only passes data and options. The accordion keeps its own state. */}
      <Accordion items={ITEMS} allowMultiple={allowMultiple} />
    </main>
  );
}
