import { useRef, useState } from "react";
// TODO 1: import { flushSync } from "react-dom";
import "./styles.css";

export default function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const renders = useRef(0); // demo only: counts renders
  const outRef = useRef(null);

  renders.current += 1;
  console.log(`1. render #${renders.current}`, { a, b, c });

  function bumpAll() {
    setA((x) => x + 1);
    setB((x) => x + 1);
    setC((x) => x + 1);
  }

  function inEvent() {
    bumpAll();
    console.log("2. event: three setters called");
  }
  function inTimeout() {
    setTimeout(() => {
      bumpAll();
      console.log("3. timeout: three setters called");
    }, 0);
  }
  async function afterAwait() {
    await Promise.resolve();
    bumpAll();
    console.log("4. after await: three setters called");
  }

  // TODO 2: make each setter its own synchronous render with flushSync(() => setA(...)).
  // Predict the render count first.
  function eachFlushed() {
    bumpAll();
  }

  function readDomNow() {
    setA((x) => x + 1);
    console.log("5. DOM right after setA shows:", outRef.current.textContent);
  }

  // TODO 3: same as readDomNow, but wrap the update in flushSync so that the DOM
  // already shows the new value when you read it on the next line.
  function readDomAfterFlush() {
    setA((x) => x + 1);
    console.log("6. DOM after flushSync shows:", outRef.current.textContent);
  }

  return (
    <div className="card">
      <h1>Batching and flushSync</h1>
      <p>
        a = <span ref={outRef}>{a}</span>, b = {b}, c = {c}
      </p>
      <p>
        renders <span className="badge">{renders.current}</span>
      </p>
      <div className="row">
        <button onClick={inEvent}>3 setters in an event handler</button>
        <button onClick={inTimeout}>3 setters in a setTimeout</button>
        <button onClick={afterAwait}>3 setters after an await</button>
        <button onClick={eachFlushed}>3 setters, each in flushSync</button>
      </div>
      <div className="row">
        <button onClick={readDomNow}>Read DOM right after setState</button>
        <button onClick={readDomAfterFlush}>Read DOM after flushSync</button>
      </div>
    </div>
  );
}
