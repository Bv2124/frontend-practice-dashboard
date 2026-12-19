/**
 * WHAT:  A compound Tabs component: Tabs, Tabs.List, Tabs.Tab, Tabs.Panel.
 * WHY:   Interviewers ask for compound components to test API design, Context usage,
 *        accessibility and how you avoid prop drilling and giant config props.
 * HOW:
 *   1. Tabs owns the active value in state.
 *   2. It shares { active, select } through Context.
 *   3. Tab and Panel read the context with a guarded hook.
 *   4. The parts are attached as statics so the JSX reads like HTML.
 * EDGE CASES: sub-component used outside Tabs, onChange optional, unknown defaultValue
 *             (no panel shows), many re-renders (memoized context value).
 */
import { createContext, useCallback, useContext, useMemo, useState } from "react";

// STEP 1: the hidden wire between the parent and its parts.
// Analogy: the baseplate under the LEGO bricks.
const TabsContext = createContext(null);

// STEP 2: guarded hook. A clear message beats "cannot read properties of null".
function useTabs(name) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`${name} must be used inside <Tabs>`);
  return ctx;
}

export default function Tabs({ defaultValue, onChange, children }) {
  const [active, setActive] = useState(defaultValue);

  // STEP 3: one function that updates state and notifies the outside world.
  // useCallback keeps its identity stable while onChange stays the same.
  const select = useCallback(
    (value) => {
      setActive(value);
      onChange?.(value);
    },
    [onChange]
  );

  // INTERVIEW TIP: memoize the context value so consumers do not re-render when the
  // parent re-renders for unrelated reasons.
  const value = useMemo(() => ({ active, select }), [active, select]);

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}

function TabList({ children }) {
  return (
    <div className="tabs" role="tablist">
      {children}
    </div>
  );
}

function Tab({ value, children }) {
  const { active, select } = useTabs("Tabs.Tab");
  const selected = active === value;
  return (
    <button
      className="tab"
      role="tab"
      aria-selected={selected}
      // Roving tabindex: only the active tab is in the tab order.
      tabIndex={selected ? 0 : -1}
      onClick={() => select(value)}
    >
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  const { active } = useTabs("Tabs.Panel");
  // COMMON MISTAKE: rendering every panel and hiding with CSS. Expensive panels
  // would all mount. Returning null keeps inactive ones out of the DOM.
  if (active !== value) return null;
  return (
    <div className="panel" role="tabpanel">
      {children}
    </div>
  );
}

// STEP 4: statics make the relationship visible: <Tabs.Tab> reads like <select><option>.
Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panel = Panel;
