import "./styles.css";
import { useCounter } from "./useCounter";

// Demo: the SAME hook with different options in two components.

function CartQuantity() {
  // Quantity must stay between 1 and 5.
  const { count, increment, decrement, reset } = useCounter(1, { min: 1, max: 5 });
  return (
    <section className="card">
      <h2>Cart quantity (min 1, max 5)</h2>
      <p className="big">{count}</p>
      <div className="row">
        <button onClick={decrement} disabled={count <= 1}>-</button>
        <button onClick={increment} disabled={count >= 5}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  );
}

function Score() {
  // Score goes up and down in tens.
  const { count, increment, decrement, reset, set } = useCounter(0, { step: 10 });
  return (
    <section className="card">
      <h2>Score (step 10)</h2>
      <p className="big">{count}</p>
      <div className="row">
        <button onClick={decrement}>-10</button>
        <button onClick={increment}>+10</button>
        <button onClick={() => set((c) => c * 2)}>Double</button>
        <button onClick={reset}>Reset</button>
      </div>
      <p className="muted">"Double" uses set with an updater function.</p>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <h1>useCounter demo</h1>
      <CartQuantity />
      <Score />
    </main>
  );
}
