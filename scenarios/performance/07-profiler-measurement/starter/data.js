// Fake catalogue and deliberately slow helpers, so the Profiler has something to find.
export const PRODUCTS = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `Product ${String(i + 1).padStart(3, "0")}`,
  price: ((i * 37) % 90) + 10,
}));

// Busy-waits for `ms` milliseconds. Stands in for "an expensive render".
// Demo only: never do this in real code.
export function burn(ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    // spin
  }
}

// An expensive statistic over the whole catalogue (it does not depend on the search text).
export function expensiveStats(products) {
  burn(12);
  const total = products.reduce((sum, p) => sum + p.price, 0);
  return { count: products.length, average: Math.round(total / products.length) };
}
