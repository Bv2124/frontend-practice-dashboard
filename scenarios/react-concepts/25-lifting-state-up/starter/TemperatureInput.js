import { useState } from "react";

const NAMES = { c: "Celsius", f: "Fahrenheit" };

// TODO 1: make this a CONTROLLED component: remove useState and use the
// `value` and `onChange` props instead. onChange should receive the new text.
export default function TemperatureInput({ scale }) {
  const [value, setValue] = useState("");
  return (
    <label className="field">
      {NAMES[scale]}
      <input value={value} onChange={(e) => setValue(e.target.value)} />
    </label>
  );
}
