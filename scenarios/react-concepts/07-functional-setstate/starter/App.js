import { useState } from "react";
import "./styles.css";

export default function App() {
  const [direct, setDirect] = useState(0);
  const [functional, setFunctional] = useState(0);

  // Direct form: the new value is computed from the `direct` of THIS render.
  function directTriple() {
    setDirect(direct + 1);
    setDirect(direct + 1);
    setDirect(direct + 1);
    console.log("1. direct: inside the handler `direct` is still", direct);
  }
  function directLater() {
    setTimeout(() => setDirect(direct + 1), 1000);
  }

  // TODO: rewrite these two with the functional form setFunctional(c => c + 1).
  function functionalTriple() {
    setFunctional(functional + 1);
    setFunctional(functional + 1);
    setFunctional(functional + 1);
  }
  function functionalLater() {
    setTimeout(() => setFunctional(functional + 1), 1000);
  }

  function reset() {
    setDirect(0);
    setFunctional(0);
  }

  return (
    <div className="card">
      <h1>Functional setState</h1>
      <div className="row" style={{ alignItems: "flex-start" }}>
        <div className="box bad" style={{ flex: 1 }}>
          <h2>Direct</h2>
          <span className="big">{direct}</span>
          <div className="row">
            <button onClick={directTriple}>+3 in one click</button>
            <button onClick={directLater}>+1 after 1 s</button>
          </div>
        </div>
        <div className="box good" style={{ flex: 1 }}>
          <h2>Functional</h2>
          <span className="big">{functional}</span>
          <div className="row">
            <button onClick={functionalTriple}>+3 in one click</button>
            <button onClick={functionalLater}>+1 after 1 s</button>
          </div>
        </div>
      </div>
      <div className="row">
        <button onClick={reset}>Reset</button>
      </div>
      <p className="muted">Click "+1 after 1 s" three times quickly, then wait.</p>
    </div>
  );
}
