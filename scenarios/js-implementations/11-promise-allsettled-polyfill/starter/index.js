/**
 * Implement promiseAllSettled(iterable) like Promise.allSettled (do not use it inside).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function promiseAllSettled(iterable) {
  // TODO: return a new Promise with a results array and a remaining counter.
  // TODO: for each item use Promise.resolve(item).then(onFulfilled, onRejected).
  // TODO: store { status: "fulfilled", value } or { status: "rejected", reason } at the item's index.
  // TODO: resolve when all have finished. An empty input resolves with [].
}

// ---------- demo (do not change) ----------
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

// Rejected promises are marked as handled so the starter does not crash while the stub is empty.
const handled = (promise) => {
  promise.catch(() => {});
  return promise;
};

async function main() {
  const mixed = await promiseAllSettled([Promise.resolve(1), handled(Promise.reject("no")), 3]);
  console.log("1. mixed results:");
  console.log(mixed);

  console.log("2. empty input (expect []):", await promiseAllSettled([]));

  const waited = await promiseAllSettled([delay(30, "slow"), handled(Promise.reject(new Error("fast")))]);
  console.log("3. waits for the slow one:", waited.map((r) => r.status));
}

main().catch((error) => console.log("Not working yet:", error.message));
