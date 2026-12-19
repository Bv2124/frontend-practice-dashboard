/**
 * WHAT:  A reusable input that exposes a tiny imperative API (focus, clear, shake)
 *        to its parent through a ref.
 * WHY:   Interviewers ask about forwardRef / useImperativeHandle to check that you
 *        understand refs, encapsulation, and when imperative code is acceptable.
 * HOW:
 *   1. forwardRef gives the component the `ref` the parent passed in.
 *   2. A private useRef keeps the real <input> element hidden inside.
 *   3. useImperativeHandle replaces what `ref.current` points to with our own object.
 *   4. The parent calls focus(), clear() or shake() and never touches the DOM node.
 * EDGE CASES: timer still running when the component unmounts (we clear it),
 *             repeated shake() calls (restart the timer), ref used before mount (null).
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

// STEP 1: wrap the component in forwardRef. The ref arrives as the 2nd argument.
// INTERVIEW TIP: in React 19 `ref` is a normal prop and forwardRef is not needed.
const FancyInput = forwardRef(function FancyInput({ label }, ref) {
  // STEP 2: a PRIVATE ref to the real DOM node. Only this file can see it.
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const [shaking, setShaking] = useState(false);

  // STEP 3: expose a small API instead of the raw element.
  // Analogy: a TV remote with 3 buttons, not the TV's circuit board.
  useImperativeHandle(
    ref,
    () => ({
      focus() {
        inputRef.current.focus();
      },
      clear() {
        inputRef.current.value = ""; // uncontrolled input: write to the DOM directly
        inputRef.current.focus();
      },
      shake() {
        clearTimeout(timerRef.current); // restart if already shaking
        setShaking(true);
        timerRef.current = setTimeout(() => setShaking(false), 300);
      },
    }),
    // COMMON MISTAKE: forgetting deps when the methods read props or state.
    // Here they only use refs and a stable setter, so [] is correct.
    []
  );

  // STEP 4: cleanup so a pending timeout cannot set state after unmount.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <label className="field">
      {label}
      <input ref={inputRef} className={shaking ? "shake" : ""} />
    </label>
  );
});

export default FancyInput;
