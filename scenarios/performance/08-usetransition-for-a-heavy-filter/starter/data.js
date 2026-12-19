// 400 fake city names built from two lists, so the data is deterministic.
const PREFIX = ["North", "South", "East", "West", "New", "Old", "Port", "Lake"];
const SUFFIX = ["ton", "ville", "burg", "field", "ford", "mouth", "haven", "wick", "dale", "bridge"];

export const ITEMS = Array.from({ length: 400 }, (_, i) => ({
  id: i + 1,
  name: `${PREFIX[i % PREFIX.length]}${SUFFIX[Math.floor(i / PREFIX.length) % SUFFIX.length]} ${i + 1}`,
}));

// Busy-waits for `ms` milliseconds. Stands in for an expensive row render.
// Demo only: never do this in real code.
export function burn(ms) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    // spin
  }
}
