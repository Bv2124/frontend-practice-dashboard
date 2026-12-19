import { useRef } from "react";
import FancyInput from "./FancyInput";
import "./styles.css";

export default function App() {
  const fancy = useRef(null);

  // TODO 3: call the methods exposed by the ref.
  // Hint: fancy.current.focus(), fancy.current.clear(), fancy.current.shake()
  function handleFocus() {}
  function handleClear() {}
  function handleShake() {}

  return (
    <main className="card">
      <h1>Imperative handle</h1>
      <FancyInput ref={fancy} label="Your name" />
      <div className="row">
        <button onClick={handleFocus}>Focus</button>
        <button onClick={handleClear}>Clear</button>
        <button onClick={handleShake}>Shake</button>
      </div>
      <p className="muted">
        {/* TODO 4: log fancy.current in an effect or handler to check that only 3 methods are exposed */}
      </p>
    </main>
  );
}
