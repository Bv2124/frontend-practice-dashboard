/**
 * WHAT:  promiseRace(iterable) behaves like Promise.race.
 * WHY:   Short question that tests promise settling rules and the timeout pattern.
 * HOW:
 *   1. Return a new Promise.
 *   2. For every item call Promise.resolve(item).then(resolve, reject).
 *   3. The first input to settle wins. Later calls are ignored (a promise settles once).
 * EDGE CASES: empty input stays pending forever, fast rejection beats slow success, plain values.
 * COMPLEXITY: O(n) to attach handlers.
 */
import assert from "node:assert";

function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    // STEP 1: spread throws a TypeError for non iterable input, which becomes a rejection.
    const items = [...iterable];

    // STEP 2: wire the SAME resolve / reject to every input.
    // COMMON MISTAKE: wiring only `resolve` and missing a fast rejection.
    for (const item of items) {
      // STEP 3: Promise.resolve wraps plain values and thenables.
      // INTERVIEW TIP: no flag needed, a promise ignores every settle call after the first.
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

// ---------- checks (throw if the implementation is wrong) ----------
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const failAfter = (ms, message) => new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));

async function outcome(fn, makeInput) {
  try {
    return { ok: true, value: await fn(makeInput()) };
  } catch (error) {
    return { ok: false, name: error.name }; // messages differ between engines
  }
}

// A timeout wrapper: the classic real life use of race.
function withTimeout(promise, ms) {
  let timerId;
  const timeout = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error("timeout")), ms);
  });
  // Clear the timer so it cannot keep the process alive when the real work wins.
  return promiseRace([promise, timeout]).finally(() => clearTimeout(timerId));
}

async function main() {
  // Create the fast timer first, so a short pause of the machine cannot reorder the two timers.
  const fastTimer = delay(5, "fast");
  const fastest = await promiseRace([delay(60, "slow"), fastTimer]);
  console.log("1. fastest wins:", fastest);
  assert.strictEqual(fastest, "fast");

  try {
    const quickFailure = failAfter(5, "boom");
    await promiseRace([delay(60, "slow"), quickFailure]);
    assert.fail("should have rejected");
  } catch (error) {
    console.log("2. fast rejection beats slow success:", error.message);
    assert.strictEqual(error.message, "boom");
  }

  const plain = await promiseRace(["now", delay(20, "later")]);
  console.log("3. plain value wins:", plain);
  assert.strictEqual(plain, "now");

  // Several settled inputs: the first one in the list wins.
  const firstInList = await promiseRace([Promise.resolve("A"), Promise.resolve("B"), "C"]);
  console.log("4. first in input order wins:", firstInList);
  assert.strictEqual(firstInList, "A");

  // Empty input stays pending forever.
  let settled = false;
  promiseRace([]).then(
    () => (settled = true),
    () => (settled = true)
  );
  await delay(30);
  console.log("5. empty input still pending after 30 ms:", !settled);
  assert.strictEqual(settled, false);

  const bad = await promiseRace(5).catch((error) => error);
  console.log("6. non iterable rejects with:", bad.name);
  assert.ok(bad instanceof TypeError);

  // Timeout pattern.
  assert.strictEqual(await withTimeout(delay(5, "in time"), 60), "in time");
  const late = await withTimeout(delay(90, "too late"), 10).catch((error) => error.message);
  console.log("7. timeout wrapper:", late);
  assert.strictEqual(late, "timeout");

  // Same outcome as the native method.
  const inputs = [
    // Already settled inputs keep the comparison independent from timer precision.
    () => [new Promise(() => {}), Promise.resolve("b")],
    () => [new Promise(() => {}), Promise.reject(new Error("e"))],
    () => [3, Promise.resolve(4)],
    () => [Promise.reject(new Error("first")), Promise.resolve("second")],
    () => new Set([Promise.resolve("only")]),
    () => 9,
  ];
  for (const [i, makeInput] of inputs.entries()) {
    const ours = await outcome(promiseRace, makeInput);
    const native = await outcome((x) => Promise.race(x), makeInput);
    assert.deepStrictEqual(ours, native, `input ${i} differs from native`);
  }
  console.log("8. same results as native Promise.race for", inputs.length, "inputs: true");
}

main()
  .then(() => console.log("All promiseRace checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
