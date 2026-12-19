import Card from "./Card";
import ColorScope from "./ColorScope";
import "./styles.css";

export default function App() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Composition</h1>

      {/* TODO 3: use the new slot API: header, children, footer */}
      <Card title="Plain" text="Just some text" buttonLabel="Ok" />

      <section className="card">
        <h3>Part B</h3>
        {/* TODO 4: pass <SlowTree /> as a child of ColorScope (import it from ./SlowTree) */}
        <ColorScope />
      </section>
    </>
  );
}
