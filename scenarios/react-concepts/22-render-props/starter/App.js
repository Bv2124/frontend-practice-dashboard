import MouseTracker from "./MouseTracker";
import Toggle from "./Toggle";
import "./styles.css";

export default function App() {
  return (
    <main className="card">
      <h1>Render props</h1>

      <h3>1. Same logic, text UI</h3>
      {/* TODO 5: pass a render prop: ({ x, y }) => <p>x: {x}, y: {y}</p> */}
      <MouseTracker />

      <h3>2. Same logic, dot UI</h3>
      {/* TODO 6: render a 14px dot absolutely positioned at left: x, top: y */}
      <MouseTracker />

      <h3>3. Children as a function</h3>
      {/* TODO 7: <Toggle>{({ on, toggle }) => (...button and details panel...)}</Toggle> */}
    </main>
  );
}
