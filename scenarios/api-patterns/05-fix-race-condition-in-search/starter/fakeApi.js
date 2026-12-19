/**
 * Fake search API for the "race condition in search" scenario. No network, only timers.
 * You do not need to edit this file.
 *
 * The important rule: SHORT queries are SLOWER than long ones (a short query matches
 * more rows, so the "server" needs more time). That makes responses arrive out of order.
 *
 *   "a"   -> 900 ms     "ap"  -> 600 ms     "app" -> 300 ms     "appl" or more -> 150 ms
 *
 * - searchFruits(query, { signal }) understands an AbortSignal (rejects with an AbortError).
 * - subscribeToLog(listener) lets the UI show requests as they start and finish.
 */
const FRUITS = [
  "Apple", "Apricot", "Avocado", "Banana", "Blueberry", "Cherry", "Grape", "Grapefruit",
  "Guava", "Kiwi", "Lemon", "Lime", "Mango", "Orange", "Papaya", "Peach", "Pear",
  "Pineapple", "Plum", "Pomegranate", "Raspberry", "Strawberry", "Watermelon",
];

const listeners = new Set();
const lines = [];

function emit(message) {
  lines.push(message);
  const snapshot = lines.slice(-10);
  listeners.forEach((listener) => listener(snapshot));
}

export function subscribeToLog(listener) {
  listeners.add(listener);
  listener(lines.slice(-10));
  return () => listeners.delete(listener);
}

function latencyFor(query) {
  if (query.length <= 1) return 900;
  if (query.length === 2) return 600;
  if (query.length === 3) return 300;
  return 150;
}

export function searchFruits(query, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal && signal.aborted) {
      reject(new DOMException("The request was aborted", "AbortError"));
      return;
    }
    emit(`-> search "${query}" started`);

    const timer = setTimeout(() => {
      signal && signal.removeEventListener("abort", onAbort);
      emit(`<- search "${query}" answered`);
      const needle = query.trim().toLowerCase();
      resolve(FRUITS.filter((name) => name.toLowerCase().includes(needle)));
    }, latencyFor(query));

    function onAbort() {
      clearTimeout(timer);
      emit(`xx search "${query}" aborted`);
      reject(new DOMException("The request was aborted", "AbortError"));
    }
    signal && signal.addEventListener("abort", onAbort, { once: true });
  });
}
