/**
 * A tiny fake suggestions backend (in memory, works offline). You do NOT need to edit it.
 *
 * It is deliberately NASTY: short queries answer SLOWLY and long queries answer QUICKLY,
 * so the response for "r" arrives AFTER the response for "rea". That is exactly the race
 * condition autocomplete code has to survive.
 *
 * It also honours an AbortSignal: when you abort, the promise rejects with an AbortError
 * and the "network" work stops. Open the console panel to see the start / abort logs.
 *
 *   apiConfig.mode = "ok" | "empty" | "error"
 */
export const apiConfig = { mode: "ok" };

const CITIES = [
  "Amsterdam", "Athens", "Austin", "Bangkok", "Barcelona", "Berlin", "Boston", "Brussels",
  "Budapest", "Cairo", "Chicago", "Copenhagen", "Dallas", "Delhi", "Dubai", "Dublin",
  "Geneva", "Hamburg", "Helsinki", "Istanbul", "Lagos", "Lisbon", "London", "Madrid",
  "Melbourne", "Miami", "Milan", "Montreal", "Mumbai", "Munich", "Nairobi", "Oslo",
  "Paris", "Prague", "Reading", "Reykjavik", "Rome", "Seattle", "Seoul", "Singapore",
  "Stockholm", "Sydney", "Tokyo", "Toronto", "Vienna", "Warsaw", "Zurich",
];

// Shorter query = slower answer (1 char: 900 ms, 2 chars: 600 ms, 3+: 250 ms).
function delayFor(query) {
  if (query.length <= 1) return 900;
  if (query.length === 2) return 600;
  return 250;
}

// GET /cities?q=...  ->  string[]  (max 8)
export function searchCities(query, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    console.log(`request started:   "${query}"`);

    const timer = setTimeout(() => {
      if (apiConfig.mode === "error") {
        reject(new Error("Could not load suggestions"));
        return;
      }
      const needle = query.trim().toLowerCase();
      const matches =
        apiConfig.mode === "empty"
          ? []
          : CITIES.filter((name) => name.toLowerCase().startsWith(needle)).slice(0, 8);
      console.log(`request finished:  "${query}" -> ${matches.length} results`);
      resolve(matches);
    }, delayFor(query));

    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      console.log(`request CANCELLED: "${query}"`);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}
