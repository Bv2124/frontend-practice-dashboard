import { useEffect, useRef } from "react";
import FancyInput from "./FancyInput";
import "./styles.css";

export default function App() {
  // The parent owns the ref object. React fills `current` after the first commit.
  const fancy = useRef(null);

  // STEP 5: call the exposed methods from event handlers (never during render).
  // COMMON MISTAKE: calling fancy.current.focus() in the render body.
  // `current` is null until the component has mounted.
  function handleFocus() {
    fancy.current.focus();
  }
  function handleClear() {
    fancy.current.clear();
  }
  function handleShake() {
    fancy.current.shake();
  }

  // STEP 6: prove that only 3 methods are exposed (no .value, no DOM node).
  useEffect(() => {
    console.log("1. exposed keys:", Object.keys(fancy.current));
    console.log("2. fancy.current.value:", fancy.current.value);
  }, []);

  return (
    <main className="card">
      <h1>Imperative handle</h1>
      <FancyInput ref={fancy} label="Your name" />
      <div className="row">
        <button onClick={handleFocus}>Focus</button>
        <button onClick={handleClear}>Clear</button>
        <button onClick={handleShake}>Shake</button>
      </div>
      <p className="muted">Open the console: the ref only has focus, clear and shake.</p>
    </main>
  );
}
