/**
 * WHAT:  An effect that loops forever because of an object dependency, fixed.
 * WHY:   "Why does my useEffect run in a loop?" is a daily React problem.
 *        Interviewers want to hear about referential equality.
 * HOW:
 *   1. Dependencies are compared with Object.is.
 *   2. An object built in the component body is new on every render.
 *   3. Fix: depend on the primitive `category` and read it inside the effect.
 *   4. A cleanup flag ignores responses from an outdated run.
 * EDGE CASES: an effect with NO dependency array that sets state loops the same way.
 */
import { useEffect, useRef, useState } from "react";
import { searchProducts } from "./fakeApi";
import "./styles.css";

function Results({ category }) {
  const [items, setItems] = useState([]);
  const runs = useRef(0); // demo only: counts effect runs

  useEffect(() => {
    runs.current += 1;
    console.log(`1. effect run #${runs.current} for ${category}`);

    // STEP 1: the bug lived here. `const options = { category }` in the body gave
    // a NEW object each render, so `[options]` always looked changed:
    // effect -> setItems -> render -> new options -> effect -> ...
    // Analogy: a thermostat reacting to the heater it just switched on.
    // STEP 2: the fix. Depend on the primitive. "tech" === "tech" every time.
    // (Alternatives: move constants outside the component, or useMemo.)

    // STEP 3: ignore outdated responses. If category changes while a request is
    // in flight, the cleanup flips the flag and the old answer is dropped.
    let ignore = false;
    searchProducts(category).then((result) => {
      if (!ignore) setItems(result);
    });
    return () => {
      ignore = true;
    };
  }, [category]);
  // COMMON MISTAKE: "fixing" this with [] while reading changing values, or by
  // silencing the lint rule. Keep dependencies honest.
  // INTERVIEW TIP: also mention the no-dependency-array loop:
  // useEffect(() => { setX(...) }) re-runs after every render.

  return (
    <div className="box">
      <p>
        effect runs <span className="badge">{runs.current}</span>
      </p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [category, setCategory] = useState("tech");
  return (
    <div className="card">
      <h1>Effect loop</h1>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="tech">tech</option>
        <option value="books">books</option>
        <option value="shoes">shoes</option>
      </select>
      <Results category={category} />
    </div>
  );
}
