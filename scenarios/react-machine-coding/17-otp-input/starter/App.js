import { useEffect, useRef, useState } from "react";
import "./styles.css";

const LENGTH = 6;
const CORRECT_CODE = "246810";

export default function App() {
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [result, setResult] = useState(null); // null | "ok" | "wrong"
  const inputs = useRef([]);

  // TODO: focus the first box once when the component mounts (useEffect with []).

  // TODO: change handler. Keep only a digit: event.target.value.replace(/\D/g, "").slice(-1)
  // Store it at `index` (immutably), clear `result`, and move focus to index + 1 when a digit was typed.
  function handleChange(index, event) {}

  // TODO: Backspace on an EMPTY box -> focus previous box and clear it.
  // ArrowLeft / ArrowRight -> move focus.
  function handleKeyDown(index, event) {}

  // TODO: paste. event.preventDefault(), read event.clipboardData.getData("text"),
  // keep digits only, spread them over the boxes starting at `index`, focus the last filled box.
  function handlePaste(index, event) {}

  // TODO: compare digits.join("") with CORRECT_CODE and set result to "ok" or "wrong".
  function verify() {}

  // TODO: empty all boxes, clear the result and focus the first box.
  function clear() {}

  const complete = digits.every((d) => d !== "");

  return (
    <main className="card">
      <h1>Enter the 6-digit code</h1>
      <p className="muted">Demo code: {CORRECT_CODE}</p>

      <div className="otp">
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            value={digit}
            inputMode="numeric"
            // TODO: add aria-label like "Digit 3 of 6" and select the text onFocus
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={(e) => handlePaste(index, e)}
          />
        ))}
      </div>

      <div className="row">
        <button type="button" className="primary" onClick={verify} disabled={!complete}>Verify</button>
        <button type="button" onClick={clear}>Clear</button>
      </div>

      {/* TODO: show "Code verified" (class success) or "Wrong code, try again" (class error) */}
    </main>
  );
}
