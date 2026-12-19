/**
 * WHAT:  promiseAll(iterable) behaves like Promise.all.
 * WHY:   Tests promise basics, ordering, counters and error handling in one short function.
 * HOW:
 *   1. Return a new Promise. Keep `results` and a `remaining` counter.
 *   2. Wrap every item with Promise.resolve(item) (plain values and thenables work).
 *   3. On success store the value AT ITS INDEX and count down. At 0, resolve.
 *   4. On the first failure call reject (later calls are ignored by the promise).
 * EDGE CASES: empty input, non iterable input, plain values, order, rejection while others still run.
 * COMPLEXITY: O(n) time and memory.
 */
import assert from "node:assert";

function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    // STEP 1: spread throws a TypeError for non iterables. Inside the executor that becomes a rejection.
    const items = [...iterable];
    const results = new Array(items.length);
    let remaining = items.length;

    // STEP 2: nothing to wait for. Without this the promise would stay pending forever.
    if (remaining === 0) {
      resolve(results);
      return;
    }

    items.forEach((item, index) => {
      // STEP 3: Promise.resolve turns plain values and thenables into promises.
      Promise.resolve(item).then((value) => {
        // COMMON MISTAKE: results.push(value) gives the wrong order. Use the index.
        results[index] = value;
        remaining -= 1;
        if (remaining === 0) resolve(results);
      }, reject); // INTERVIEW TIP: reject can be called many times, only the first one counts.
    });
  });
}

// ---------- checks (throw if the implementation is wrong) ----------
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const fail = (ms, message) => new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));

// Run the same input through the native and our version and compare the outcome.
async function outcome(fn, makeInput) {
  try {
    return { ok: true, value: await fn(makeInput()) };
  } catch (error) {
    return { ok: false, name: error.name }; // messages differ between engines
  }
}

async function main() {
  const ordered = await promiseAll([delay(30, "a"), delay(10, "b"), "c"]);
  console.log("1. keeps input order:", ordered);
  assert.deepStrictEqual(ordered, ["a", "b", "c"]);

  try {
    await promiseAll([delay(10, "a"), Promise.reject(new Error("boom"))]);
    assert.fail("should have rejected");
  } catch (error) {
    console.log("2. rejects with the first error:", error.message);
    assert.strictEqual(error.message, "boom");
  }

  const empty = await promiseAll([]);
  console.log("3. empty input:", empty);
  assert.deepStrictEqual(empty, []);

  const fromSet = await promiseAll(new Set([1, Promise.resolve(2)]));
  console.log("4. Set of values:", fromSet);
  assert.deepStrictEqual(fromSet, [1, 2]);

  // Fail fast: the rejection must arrive BEFORE the slow promise has finished.
  let slowDone = false;
  const failure = fail(5, "fast failure"); // created first: a short pause cannot reorder the timers
  const slow = delay(60, "slow").then(() => (slowDone = true));
  let rejectedFirst = false;
  await promiseAll([slow, failure]).catch(() => {
    rejectedFirst = !slowDone;
  });
  console.log("5. rejected without waiting for the slow one:", rejectedFirst);
  assert.ok(rejectedFirst, "must not wait for the slow promise");

  // Thenables and non iterables.
  const thenable = { then: (resolve) => resolve("from thenable") };
  assert.deepStrictEqual(await promiseAll([thenable]), ["from thenable"]);
  let threwSync = false;
  let rejection;
  try {
    rejection = promiseAll(5).catch((error) => error);
  } catch {
    threwSync = true;
  }
  console.log("6. non iterable rejects (no sync throw):", !threwSync, (await rejection).name);
  assert.strictEqual(threwSync, false);
  assert.ok((await rejection) instanceof TypeError);

  // Same outcome as the native Promise.all for several inputs.
  const inputs = [
    () => [delay(30, 1), 2, delay(5, 3)],
    () => [],
    () => [1, Promise.reject(new Error("e1")), fail(30, "e2")],
    () => "ab", // strings are iterable: ["a", "b"]
    () => new Set([delay(5, "x")]),
    () => 42,
  ];
  for (const [i, makeInput] of inputs.entries()) {
    const ours = await outcome(promiseAll, makeInput);
    const native = await outcome((x) => Promise.all(x), makeInput);
    assert.deepStrictEqual(ours, native, `input ${i} differs from native`);
  }
  console.log("7. same results as native Promise.all for", inputs.length, "inputs: true");
}

main()
  .then(() => console.log("All promiseAll checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
