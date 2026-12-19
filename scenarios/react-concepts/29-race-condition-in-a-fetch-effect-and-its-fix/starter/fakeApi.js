// A fake search API. SHORTER queries are SLOWER, so responses can arrive out of order.
// No network is used: only setTimeout.
const TERMS = [
  "react", "react router", "react query", "reactive", "redux", "reducer", "readme",
  "rest", "router", "ref", "render", "remix", "recoil", "regex", "responsive",
];

export function searchTerms(query, { signal } = {}) {
  const delayMs = Math.max(200, 1000 - query.length * 200); // r=800, re=600, rea=400, react=200
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const items = TERMS.filter((term) => term.includes(query.toLowerCase()));
      resolve({ query, items });
    }, delayMs);

    // Support cancellation like fetch does.
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}
