import { useReducer, useRef, useState } from "react";
import "./styles.css";

// Demo only: counts renders by mutating a ref while rendering.
function useRenderCount() {
  const renders = useRef(0);
  renders.current += 1;
  return renders.current;
}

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

// PREDICT: click 3 times. What does the screen show? What does the console show?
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

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);

  // TODO: this variable is re-created on every render, so Stop cannot find the
  // interval that Start created. Replace it with a ref (useRef) and add an effect
  // that clears the interval when the component unmounts.
  let timerId = null;

  function start() {
    if (timerId) return;
    timerId = setInterval(() => setSeconds((s) => s + 1), 1000);
    console.log("2. started interval", timerId);
  }
  function stop() {
    console.log("3. stopping interval", timerId);
    clearInterval(timerId);
    timerId = null;
  }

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

function FocusInput() {
  // TODO: create a ref, attach it to the input, and focus it in the click handler.
  function focusInput() {}

  return (
    <div className="box">
      <h2>Focus input</h2>
      <input placeholder="click Focus" />{" "}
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
    </div>
  );
}
