import "./styles.css";
import { useToggle } from "./useToggle";

// Demo: the SAME hook is reused in two independent components.

function Dropdown() {
  const [open, toggleOpen] = useToggle(false);
  return (
    <section className="card">
      <h2>Dropdown (reuse 1)</h2>
      <div className="dropdown">
        <button onClick={toggleOpen}>{open ? "Close menu" : "Open menu"}</button>
        {open && (
          <div className="menu">
            <div>Profile</div>
            <div>Settings</div>
            <div>Log out</div>
          </div>
        )}
      </div>
    </section>
  );
}

function ModalDemo() {
  const [isOpen, toggleOpen] = useToggle(false);
  return (
    <section className="card">
      <h2>Modal (reuse 2)</h2>
      <button onClick={() => toggleOpen(true)}>Open modal</button>
      {isOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <p>Hello from a modal.</p>
            <button onClick={() => toggleOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}

export default function App() {
  const [dark, toggleDark] = useToggle(true);
  return (
    <main>
      <h1>useToggle demo</h1>
      <section className="card">
        <h2>Switch (reuse 3)</h2>
        <span className={dark ? "badge" : "badge off"}>{dark ? "Dark mode ON" : "Dark mode OFF"}</span>
        <div className="row">
          <button onClick={toggleDark}>Toggle</button>
          <button onClick={() => toggleDark(true)}>Force ON</button>
          <button onClick={() => toggleDark(false)}>Force OFF</button>
        </div>
      </section>
      <Dropdown />
      <ModalDemo />
    </main>
  );
}
