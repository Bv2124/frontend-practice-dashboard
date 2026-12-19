/**
 * A tiny fake search backend (in memory, answers after a delay, works offline).
 * You do NOT need to edit this file.
 *
 *   apiConfig.mode = "ok"     -> normal results
 *   apiConfig.mode = "empty"  -> always no results
 *   apiConfig.mode = "error"  -> every call rejects
 *
 * The app has a "Simulate" dropdown that changes `apiConfig.mode` for you.
 */
export const apiConfig = { mode: "ok" };

const DELAY_MS = 400;
const LANGUAGES = [
  "JavaScript", "TypeScript", "Java", "Python", "Ruby", "Rust", "Go", "Kotlin",
  "Swift", "C", "C++", "C#", "PHP", "Perl", "Scala", "Haskell", "Elixir", "Dart",
  "Lua", "R", "Julia", "Clojure", "Erlang", "OCaml",
];

// GET /languages?q=... -> string[]
export function searchLanguages(query) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (apiConfig.mode === "error") {
        reject(new Error("Search failed. Please try again."));
        return;
      }
      if (apiConfig.mode === "empty") {
        resolve([]);
        return;
      }
      const needle = query.trim().toLowerCase();
      resolve(LANGUAGES.filter((name) => name.toLowerCase().includes(needle)));
    }, DELAY_MS);
  });
}
