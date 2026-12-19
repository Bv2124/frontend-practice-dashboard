/**
 * WHAT:  Four widgets that show when to use a ref and when to use state.
 * WHY:   "useRef vs useState" tests whether you understand renders: state
 *        notifies React, a ref does not.
 * HOW:
 *   1. StateCounter: UI data -> state, every click re-renders.
 *   2. RefCounter: updates silently, the screen lags until another render.
 *   3. Stopwatch: the interval id lives in a ref (not shown, must survive renders).
 *   4. FocusInput: a ref points at the DOM node.
 * EDGE CASES: never read/write ref.current during render in real code (the render
 *             counters here are a teaching shortcut). Clear intervals on unmount.
 */
import { useEffect, useReducer, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

// STEP 1: state = data the user sees. Changing it re-renders, so the screen is always right.
function StateCounter() {
  const [clicks, setClicks] = useState(0);
  const renders = useRenderCount();
  return (
    <div className="box">
      <h2>State counter</h2>
      <button onClick={() => setClicks((c) => c + 1)}>Click (state)</button> shows{" "}
      <strong>{clicks}</strong>, renders <span className="badge">{renders}</span>
    </div>
  );
}

// STEP 2: a ref changes silently. The value is correct (see the console) but the
// screen is stale until something else re-renders the component.
// Analogy: the referee's private notebook, the crowd only sees the scoreboard.
// COMMON MISTAKE: showing ref.current in the UI and expecting it to update.
function RefCounter() {
  const clicks = useRef(0);
  const [, forceRender] = useReducer((n) => n + 1, 0);
  const renders = useRenderCount();
  return (
    <div className="box">
      <h2>Ref counter</h2>
      <button
        onClick={() => {
          clicks.current += 1;
          console.log("1. ref clicks:", clicks.current);
        }}
      >
        Click (ref)
      </button>{" "}
      shows <strong>{clicks.current}</strong>, renders <span className="badge">{renders}</span>
      <div className="row">
        <button onClick={forceRender}>Force re-render</button>
      </div>
    </div>
  );
}

// STEP 3: the interval id is not shown anywhere and must survive renders -> ref.
// A plain `let timerId` would be a brand new variable on every render, so Stop
// would clear `null` and the interval would keep running.
function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const timerId = useRef(null);

  function start() {
    if (timerId.current !== null) return; // already running, do not stack intervals
    timerId.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    console.log("2. started interval", timerId.current);
  }
  function stop() {
    console.log("3. stopping interval", timerId.current);
    clearInterval(timerId.current);
    timerId.current = null;
  }

  // Clean up on unmount so a running stopwatch does not leak.
  useEffect(() => {
    return () => clearInterval(timerId.current);
  }, []);

  return (
    <div className="box">
      <h2>Stopwatch</h2>
      <span className="big">{seconds}s</span>
      <div className="row">
        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
      </div>
    </div>
  );
}

// STEP 4: refs are also the escape hatch to the DOM. `current` is null until mounted.
function FocusInput() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div className="box">
      <h2>Focus input</h2>
      <input ref={inputRef} placeholder="click Focus" />{" "}
      <button onClick={focusInput}>Focus</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="card">
      <h1>useRef vs useState</h1>
      <StateCounter />
      <RefCounter />
      <Stopwatch />
      <FocusInput />
      {/* INTERVIEW TIP: "Does it appear on screen? State. Just remembered between renders? Ref." */}
    </div>
  );
}
