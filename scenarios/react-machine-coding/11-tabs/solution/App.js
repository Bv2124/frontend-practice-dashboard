/**
 * WHAT:  A reusable, accessible Tabs component with full keyboard support.
 * WHY:   Interviewers use it to see if you know the ARIA tabs pattern, roving tabindex,
 *        refs for focus management and derived state, not just "show/hide a div".
 * HOW:
 *   1. State is only `activeId`; the active tab/panel is derived with find().
 *   2. Roles and ids connect tab <-> panel (aria-controls / aria-labelledby).
 *   3. Roving tabindex: only the active tab is reachable with the Tab key.
 *   4. Arrow keys, Home and End change the active tab AND move DOM focus via refs.
 * EDGE CASES: wrap-around at both ends, first render, preventDefault on handled keys.
 */
import { useRef, useState } from "react";
import { TABS } from "./data";
import "./styles.css";

function Tabs({ tabs }) {
  // STEP 1: one piece of state. Store the id, not the whole tab object.
  const [activeId, setActiveId] = useState(tabs[0].id);
  // Refs hold the real <button> nodes so we can call .focus() on them.
  const tabRefs = useRef({});

  // STEP 2: derived data. COMMON MISTAKE: a second `panel` state that can go out of sync.
  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  // STEP 3: keyboard navigation. Analogy: a ring binder, the arrow keys flip the dividers.
  function handleKeyDown(event, index) {
    const last = tabs.length - 1;
    let nextIndex;

    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1; // wrap
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? last : index - 1; // wrap
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = last;
    else return; // not our key, let the browser handle it

    event.preventDefault(); // keep Home/End/arrows from scrolling the page
    const nextTab = tabs[nextIndex];
    setActiveId(nextTab.id); // activate it (automatic activation)
    tabRefs.current[nextTab.id]?.focus(); // and move the real focus there
    // INTERVIEW TIP: for heavy panels use MANUAL activation: arrows only move focus and
    // Enter / Space activates. Mention that you know both variants.
  }

  return (
    <div>
      <div className="tablist" role="tablist" aria-label="Product information">
        {tabs.map((tab, index) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              className="tab"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              // STEP 4: roving tabindex. COMMON MISTAKE: leaving every tab at 0, so the
              // keyboard user has to press Tab once per tab.
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* STEP 5: only the active panel is rendered. Trade off: its internal state is lost
          when you switch away. Keep all mounted with `hidden` if that matters. */}
      <div
        className="tabpanel"
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
        tabIndex={0}
      >
        <h2>{activeTab.heading}</h2>
        <p>{activeTab.body}</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main className="card">
      <h1>Trailblazer backpack</h1>
      {/* The parent only passes data. The component owns its own active state. */}
      <Tabs tabs={TABS} />
    </main>
  );
}
