import MouseTracker from "./MouseTracker";
import Toggle from "./Toggle";
import "./styles.css";

export default function App() {
  return (
    <main className="card">
      <h1>Render props</h1>

      <h3>1. Same logic, text UI</h3>
      {/* STEP 5: the render prop receives { x, y } and returns JSX. */}
      <MouseTracker render={({ x, y }) => <p>x: {x}, y: {y}</p>} />

      <h3>2. Same logic, dot UI</h3>
      {/* STEP 6: a different view of the SAME state. */}
      <MouseTracker
        render={({ x, y }) => (
          <span
            style={{
              position: "absolute",
              left: x - 7,
              top: y - 7,
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#6672ff",
              pointerEvents: "none",
            }}
          />
        )}
      />

      <h3>3. Children as a function</h3>
      {/* STEP 7: Toggle owns `on`, we own the markup. */}
      <Toggle>
        {({ on, toggle }) => (
          <div>
            <button onClick={toggle}>{on ? "Hide details" : "Show details"}</button>
            {on && <p className="ok">Here are the details.</p>}
          </div>
        )}
      </Toggle>
    </main>
  );
}
