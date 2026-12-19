/**
 * Implement promiseAll(iterable) like Promise.all (do not use Promise.all inside).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function promiseAll(iterable) {
  // TODO: return a new Promise.
  // TODO: convert each item with Promise.resolve(item) and store the result at its index.
  // TODO: resolve when all are done (count them), reject on the first rejection.
  // TODO: an empty input resolves with [].
}

// ---------- demo (do not change) ----------
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

// Rejected promises are marked as handled so the starter does not crash while the stub is empty.
const handled = (promise) => {
  promise.catch(() => {});
  return promise;
};

async function main() {
  const ordered = await promiseAll([delay(30, "a"), delay(10, "b"), "c"]);
  console.log("1. keeps input order (expect a,b,c):", ordered);

  try {
    await promiseAll([delay(10, "a"), handled(Promise.reject(new Error("boom")))]);
    console.log("2. should have rejected");
  } catch (error) {
    console.log("2. rejects with the first error (expect boom):", error.message);
  }

  console.log("3. empty input (expect []):", await promiseAll([]));
  console.log("4. Set of values (expect [1, 2]):", await promiseAll(new Set([1, Promise.resolve(2)])));
}

main().catch((error) => console.log("Not working yet:", error.message));
