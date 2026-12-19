import { useState } from "react";
import SlowTree from "./SlowTree";

const COLORS = ["#ffffff", "#e6f4ea", "#fde8e8"];

// Holds a colour in state and paints a background.
// TODO 2: accept `children` and render {children} instead of <SlowTree /> below.
export default function ColorScope() {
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
      <SlowTree />
    </div>
  );
}
