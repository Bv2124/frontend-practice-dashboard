/**
 * Implement promiseRace(iterable) like Promise.race (do not use it inside).
 * Read question.md for the rules. The demo at the bottom prints results.
 */

function promiseRace(iterable) {
  // TODO: return a new Promise.
  // TODO: for every item call Promise.resolve(item).then(resolve, reject).
  // The first one to settle wins, because a promise can settle only once.
}

// ---------- demo (do not change) ----------
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const failAfter = (ms, message) => {
  const promise = new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
  promise.catch(() => {}); // marked as handled so the starter does not crash while the stub is empty
  return promise;
};

async function main() {
  console.log("1. fastest wins (expect fast):", await promiseRace([delay(30, "slow"), delay(10, "fast")]));

  try {
    await promiseRace([delay(30, "slow"), failAfter(10, "boom")]);
    console.log("2. should have rejected");
  } catch (error) {
    console.log("2. fast rejection wins (expect boom):", error.message);
  }

  console.log("3. plain value wins (expect now):", await promiseRace(["now", delay(10, "later")]));
}

main().catch((error) => console.log("Not working yet:", error.message));
