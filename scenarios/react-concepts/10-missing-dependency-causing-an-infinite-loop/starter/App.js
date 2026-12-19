import { useEffect, useRef, useState } from "react";
import { searchProducts } from "./fakeApi";
import "./styles.css";

function Results({ category }) {
  // This object is a NEW reference on every render.
  const options = { category };
  const [items, setItems] = useState([]);
  const runs = useRef(0); // demo only: counts effect runs

  // TODO: fix the infinite loop.
  // 1. Depend on the primitive `category` instead of the `options` object.
  // 2. Read `category` directly inside the effect.
  // 3. Add a cleanup that ignores a response that arrives after the effect re-ran.
  useEffect(() => {
    runs.current += 1;
    console.log(`1. effect run #${runs.current}`);

    // Safety breaker so the tab survives the demo. Not part of the real fix.
    if (runs.current > 12) {
      console.warn("2. breaker: stopped after 12 runs, this would loop forever");
      return;
    }

    searchProducts(options.category).then((result) => setItems(result));
  }, [options]);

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
