import { createContext, useContext, useState } from "react";

// TODO 1: the shared channel between Tabs and its parts.
const TabsContext = createContext(null);

// TODO 2: useTabs(name) reads the context and throws
// `${name} must be used inside <Tabs>` when it is null.
function useTabs(name) {
  return useContext(TabsContext);
}

export default function Tabs({ defaultValue, onChange, children }) {
  const [active, setActive] = useState(defaultValue);

  // TODO 3: select(value) sets the active value and calls onChange?.(value).

  // TODO 4: wrap children in <TabsContext.Provider value={{ active, select }}>.
  return <div>{children}</div>;
}

function TabList({ children }) {
  return <div className="tabs" role="tablist">{children}</div>;
}

function Tab({ value, children }) {
  // TODO 5: read active/select with useTabs("Tabs.Tab"); set aria-selected and onClick.
  return (
    <button className="tab" role="tab" aria-selected={false}>
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  // TODO 6: render children only when value === active.
  return <div className="panel" role="tabpanel">{children}</div>;
}

// TODO 7: attach the parts: Tabs.List = TabList; Tabs.Tab = Tab; Tabs.Panel = Panel;
