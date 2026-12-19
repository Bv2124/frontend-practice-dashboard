/**
 * WHAT:  useMemo caching a slow calculation so unrelated renders skip it.
 * WHY:   Interviewers want to hear WHEN memoization helps (expensive work,
 *        stable inputs) and when it does not (cheap work, wrong deps).
 * HOW:
 *   1. countPrimes is slow, so running it on every render is wasteful.
 *   2. The theme toggle re-renders App but does not change `limit`.
 *   3. useMemo(() => ..., [limit]) recomputes only when `limit` changes.
 *   4. A ref counts real runs so you can see the difference.
 * EDGE CASES: dependency array must list everything the callback reads.
 *             StrictMode would run the memo callback twice in development.
 */
import { useMemo, useRef, useState } from "react";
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
  const runs = useRef(0); // demo only: counts how often the calculation really runs

  // STEP 1: memoize the work, not just the variable. The slow call is INSIDE the
  // callback, so it only executes when React decides to recompute.
  // Analogy: the sauce stays warm until the recipe (limit) changes.
  // STEP 2: the dependency array is [limit]. Toggling `dark` does not change it,
  // so the cached result is returned instantly.
  const { primes, ms } = useMemo(() => {
    runs.current += 1; // side effect only for the demo counter
    const start = performance.now();
    const result = countPrimes(limit);
    const elapsed = Math.round(performance.now() - start);
    console.log(`1. calculation ran #${runs.current} for limit ${limit} (${elapsed} ms)`);
    return { primes: result, ms: elapsed };
  }, [limit]);

  // This render is cheap: it just picks colours. It re-renders on toggle.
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
      {/* INTERVIEW TIP: measure first. useMemo costs memory and a deps comparison,
          so memoizing cheap work can make things slower. */}
      {/* COMMON MISTAKE: forgetting a dependency gives you a stale cached value. */}
    </div>
  );
}
