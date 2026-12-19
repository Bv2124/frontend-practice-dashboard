import { useState } from "react";

const COLORS = ["#ffffff", "#e6f4ea", "#fde8e8"];

// STEP 3: the wrapper owns `color`, but does NOT create its children.
// COMMON MISTAKE: writing <SlowTree /> here. That element would be re-created on
// every colour change, so SlowTree would re-render each time.
export default function ColorScope({ children }) {
  const [color, setColor] = useState(COLORS[0]);
  return (
    <div style={{ background: color, padding: 12, borderRadius: 8 }}>
      <div className="row">
        {COLORS.map((c) => (
          <button key={c} onClick={() => setColor(c)} style={{ background: c }}>
            {c}
          </button>
        ))}
      </div>
      {/* `children` was created by App. When only ColorScope's state changes, App does
          not re-render, so this is the SAME element object and React bails out. */}
      {children}
    </div>
  );
}
