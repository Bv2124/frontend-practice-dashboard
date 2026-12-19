import { useEffect, useRef, useState } from "react";
import "./styles.css";
import { useThrottle } from "./useThrottle";

// Reuse 1: a slider. We log each time the throttled value changes.
function SliderDemo() {
  const [value, setValue] = useState(0);
  const throttled = useThrottle(value, 500);
  const renders = useRef(0);
  renders.current += 1;

  useEffect(() => {
    console.log("1. throttled slider value:", throttled);
  }, [throttled]);

  return (
    <section className="card">
      <h2>Slider (reuse 1, interval 500)</h2>
      <input type="range" min="0" max="100" value={value} onChange={(e) => setValue(Number(e.target.value))} />
      <p className="muted">Raw: {value} | Throttled: {throttled}</p>
      <p className="muted">Renders of this component so far: {renders.current}</p>
    </section>
  );
}

// Reuse 2: a mouse tracker that updates the throttled position twice per second.
function MouseTracker() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const throttledPos = useThrottle(pos, 500);

  return (
    <section className="card" onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      <h2>Mouse tracker (reuse 2, interval 500)</h2>
      <p className="muted">Move the mouse over this card.</p>
      <p>Raw: {pos.x}, {pos.y}</p>
      <p>Throttled: {throttledPos.x}, {throttledPos.y}</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useThrottle demo</h1>
      <SliderDemo />
      <MouseTracker />
    </main>
  );
}
