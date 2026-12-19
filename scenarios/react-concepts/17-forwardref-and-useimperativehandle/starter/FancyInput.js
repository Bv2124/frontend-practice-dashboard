import { useRef, useState } from "react";

// TODO 1: wrap this component in forwardRef so it receives the parent's ref
// Hint: forwardRef((props, ref) => { ... })
export default function FancyInput({ label }) {
  const inputRef = useRef(null); // private ref to the real <input>
  const [shaking, setShaking] = useState(false);

  // TODO 2: use useImperativeHandle(ref, () => ({ focus, clear, shake }), [])
  // so the parent only gets those three methods.
  // - focus: inputRef.current.focus()
  // - clear: empty the input value, then focus it
  // - shake: setShaking(true), then setShaking(false) after 300 ms

  return (
    <label className="field">
      {label}
      <input ref={inputRef} className={shaking ? "shake" : ""} />
    </label>
  );
}
