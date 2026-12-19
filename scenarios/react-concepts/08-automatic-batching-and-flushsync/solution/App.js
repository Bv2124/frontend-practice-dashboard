/**
 * WHAT:  React 18 automatic batching, and flushSync as the opt-out.
 * WHY:   Interviewers ask "what happens when you call setState three times?" and
 *        "what changed in React 18?". flushSync shows you know the escape hatch.
 * HOW:
 *   1. A ref counter + a console.log show every render.
 *   2. Three setters in a handler / timeout / after await -> ONE render.
 *   3. Three setters each wrapped in flushSync -> THREE renders.
 *   4. Reading the DOM right after a setter shows the OLD value; after flushSync
 *      it shows the NEW one.
 * EDGE CASES: never call flushSync during render or inside an effect.
 *             Needs createRoot (index.js) for batching outside React events.
 */
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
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

  // STEP 1: inside an event handler. Analogy: the waiter writes down all three
  // dishes and walks to the kitchen once. One render.
  function inEvent() {
    bumpAll();
    console.log("2. event: three setters called, no render yet");
  }

  // STEP 2: React 17 rendered 3 times here. React 18 (createRoot) batches this too.
  function inTimeout() {
    setTimeout(() => {
      bumpAll();
      console.log("3. timeout: three setters called, one render follows");
    }, 0);
  }
  async function afterAwait() {
    await Promise.resolve();
    bumpAll();
    console.log("4. after await: three setters called, one render follows");
  }

  // STEP 3: flushSync renders and commits before it returns, so each call is
  // its own render. Three calls = three renders.
  // COMMON MISTAKE: sprinkling flushSync "to be safe" kills batching.
  function eachFlushed() {
    flushSync(() => setA((x) => x + 1));
    flushSync(() => setB((x) => x + 1));
    flushSync(() => setC((x) => x + 1));
  }

  // STEP 4a: state is a snapshot and the DOM is updated later, so we read the OLD text.
  function readDomNow() {
    setA((x) => x + 1);
    console.log("5. DOM right after setA shows:", outRef.current.textContent);
  }

  // STEP 4b: after flushSync the DOM is already updated, so we read the NEW text.
  // INTERVIEW TIP: legit uses are measuring/scrolling/focusing right after an update.
  // Often useLayoutEffect or a ref callback is the cleaner tool.
  function readDomAfterFlush() {
    flushSync(() => setA((x) => x + 1));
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
