/**
 * WHAT:  A 6-box one-time-password input with auto-advance, backspace, arrows and paste.
 * WHY:   Interviewers use it to test controlled inputs, refs for focus management,
 *        keyboard events and clipboard handling in one small component.
 * HOW:
 *   1. `digits` is an array of 6 strings (one per box), updated immutably.
 *   2. `inputs` is a ref holding the 6 DOM nodes so we can call .focus().
 *   3. onChange sanitises to a digit and moves focus forward.
 *   4. onKeyDown handles Backspace and the arrow keys.
 *   5. onPaste spreads the pasted digits across the boxes.
 * EDGE CASES: letters, paste longer than 6, paste in the middle, Backspace in box 1.
 */
import { useEffect, useRef, useState } from "react";
import "./styles.css";

const LENGTH = 6;
const CORRECT_CODE = "246810";

export default function App() {
  // STEP 1: state = the digits. Focus is NOT state; it lives in the DOM (refs).
  const [digits, setDigits] = useState(Array(LENGTH).fill(""));
  const [result, setResult] = useState(null); // null | "ok" | "wrong"
  const inputs = useRef([]);

  // Small helper. `?.` because a ref can be null while unmounted.
  function focusBox(index) {
    inputs.current[index]?.focus();
  }

  // STEP 2: focus the first box once on mount.
  useEffect(() => {
    focusBox(0);
  }, []);

  // Replace one box immutably. COMMON MISTAKE: digits[i] = x mutates state.
  function setDigit(index, value) {
    setDigits((prev) => prev.map((d, i) => (i === index ? value : d)));
  }

  // STEP 3: typing. Keep only the LAST typed digit so overtyping a filled box works.
  function handleChange(index, event) {
    const digit = event.target.value.replace(/\D/g, "").slice(-1);
    setDigit(index, digit);
    setResult(null);
    if (digit && index < LENGTH - 1) focusBox(index + 1);
  }

  // STEP 4: keyboard navigation.
  function handleKeyDown(index, event) {
    if (event.key === "Backspace" && digits[index] === "" && index > 0) {
      event.preventDefault(); // stop the browser doing anything else with the key
      setDigit(index - 1, "");
      setResult(null);
      focusBox(index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      focusBox(index - 1);
    } else if (event.key === "ArrowRight" && index < LENGTH - 1) {
      focusBox(index + 1);
    }
  }

  // STEP 5: paste. INTERVIEW TIP: always preventDefault, or the browser pastes the
  // whole string into one box and your sanitising is bypassed.
  function handlePaste(index, event) {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    const next = [...digits];
    for (let i = 0; i < pasted.length && index + i < LENGTH; i++) {
      next[index + i] = pasted[i];
    }
    setDigits(next);
    setResult(null);
    focusBox(Math.min(index + pasted.length, LENGTH) - 1);
  }

  // STEP 6: verify. In a real app this is a server call, never a client constant.
  function verify() {
    setResult(digits.join("") === CORRECT_CODE ? "ok" : "wrong");
  }

  function clear() {
    setDigits(Array(LENGTH).fill(""));
    setResult(null);
    focusBox(0);
  }

  const complete = digits.every((d) => d !== "");

  return (
    <main className="card">
      <h1>Enter the 6-digit code</h1>
      <p className="muted">Demo code: {CORRECT_CODE}</p>

      <div className="otp" role="group" aria-label="One-time code">
        {digits.map((digit, index) => (
          <input
            // Index as key is fine here: the list never reorders and has a fixed length.
            key={index}
            ref={(el) => (inputs.current[index] = el)}
            value={digit}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${index + 1} of ${LENGTH}`}
            onFocus={(e) => e.target.select()}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={(e) => handlePaste(index, e)}
          />
        ))}
      </div>

      <div className="row">
        <button type="button" className="primary" onClick={verify} disabled={!complete}>
          Verify
        </button>
        <button type="button" onClick={clear}>Clear</button>
      </div>

      {/* aria-live announces the result to screen readers without moving focus. */}
      <p aria-live="polite" className={result === "ok" ? "success" : "error"}>
        {result === "ok" && "Code verified"}
        {result === "wrong" && "Wrong code, try again"}
      </p>
    </main>
  );
}
