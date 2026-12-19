import { useState } from "react";
import { TABS } from "./data";
import "./styles.css";

function Tabs({ tabs }) {
  const [activeId, setActiveId] = useState(tabs[0].id);

  // TODO: derive the active tab object from `activeId` (do not store it in state).
  const activeTab = tabs[0];

  // TODO: keyboard support. Keep refs to the tab buttons, then on ArrowRight / ArrowLeft
  // (wrap around), Home and End: compute the next tab, setActiveId, and focus its button.
  // Hint: const tabRefs = useRef({}); and ref={(node) => (tabRefs.current[tab.id] = node)}
  function handleKeyDown(event, index) {}

  return (
    <div>
      {/* TODO: add role="tablist" and an aria-label here. */}
      <div className="tablist">
        {tabs.map((tab, index) => (
          // TODO: role="tab", id, aria-selected, aria-controls and the roving tabIndex
          // (0 for the active tab, -1 for the others).
          <button
            key={tab.id}
            type="button"
            className="tab"
            onClick={() => setActiveId(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TODO: role="tabpanel", an id and aria-labelledby pointing at the active tab. */}
      <div className="tabpanel">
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
      <Tabs tabs={TABS} />
    </main>
  );
}
