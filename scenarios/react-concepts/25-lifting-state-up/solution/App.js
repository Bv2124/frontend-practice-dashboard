/**
 * WHAT:  Two temperature inputs (Celsius, Fahrenheit) that stay in sync.
 * WHY:   Lifting state up is the foundation of React data flow. Interviewers check
 *        single source of truth, derived data and controlled components.
 * HOW:
 *   1. App (the closest common parent) owns { value, scale }.
 *   2. The edited input shows the raw text; the other shows a derived conversion.
 *   3. TemperatureInput is controlled: value + onChange props, no state.
 *   4. "Boils" is derived during render, not stored.
 * EDGE CASES: empty input, non-numeric text, same-scale conversion, rounding.
 */
import { useState } from "react";
import { convert } from "./convert";
import TemperatureInput from "./TemperatureInput";
import "./styles.css";

export default function App() {
  // STEP 2: ONE source of truth. COMMON MISTAKE: storing celsius AND fahrenheit in
  // state, then trying to keep them equal with useEffect. They drift and flicker.
  const [temp, setTemp] = useState({ value: "", scale: "c" });

  // STEP 3: derive both displayed values. The active field keeps what the user typed
  // so the cursor is not fought by rounding.
  const celsius = temp.scale === "c" ? temp.value : convert(temp.value, "f", "c");
  const fahrenheit = temp.scale === "f" ? temp.value : convert(temp.value, "c", "f");

  // INTERVIEW TIP: say "data flows down, events flow up" and "derive, do not duplicate".
  // STEP 4: derived value, not state. NaN >= 100 is false, so invalid input is safe.
  const boils = parseFloat(celsius) >= 100;

  return (
    <main className="card">
      <h1>Lifting state up</h1>
      {/* STEP 5: data down (value), events up (onChange). */}
      <TemperatureInput scale="c" value={celsius} onChange={(value) => setTemp({ value, scale: "c" })} />
      <TemperatureInput scale="f" value={fahrenheit} onChange={(value) => setTemp({ value, scale: "f" })} />
      <p className={boils ? "badge ok" : "badge"}>{boils ? "Water boils" : "Water does not boil"}</p>
    </main>
  );
}
