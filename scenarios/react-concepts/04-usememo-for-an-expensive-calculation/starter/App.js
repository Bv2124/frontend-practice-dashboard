import { useRef, useState } from "react";
import "./styles.css";

// A deliberately slow calculation: count primes below `limit` by trial division.
function countPrimes(limit) {
  let count = 0;
  for (let n = 2; n < limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
  }
  return count;
}

export default function App() {
  const [limit, setLimit] = useState(100000);
  const [dark, setDark] = useState(false);
  const runs = useRef(0);

  // TODO: this runs on EVERY render (even the theme toggle).
  // Wrap the calculation in useMemo(() => ..., [limit]) so it only runs when `limit` changes.
  runs.current += 1;
  const start = performance.now();
  const primes = countPrimes(limit);
  const ms = Math.round(performance.now() - start);
  console.log(`1. calculation ran #${runs.current} for limit ${limit} (${ms} ms)`);

  const theme = dark ? { background: "#222", color: "#fff" } : { background: "#fff", color: "#222" };

  return (
    <div className="card" style={theme}>
      <h1>useMemo</h1>
      <p>
        Primes below {limit}: <strong>{primes}</strong> ({ms} ms)
      </p>
      <p>
        Calculation ran <span className="badge">{runs.current}</span> times
      </p>
      <div className="row">
        {[100000, 300000, 600000].map((value) => (
          <button key={value} onClick={() => setLimit(value)}>
            limit {value}
          </button>
        ))}
        <button onClick={() => setDark((d) => !d)}>Toggle theme</button>
      </div>
    </div>
  );
}
