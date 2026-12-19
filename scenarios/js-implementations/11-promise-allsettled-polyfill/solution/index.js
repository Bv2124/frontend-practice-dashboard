/**
 * WHAT:  promiseAllSettled(iterable) behaves like Promise.allSettled.
 * WHY:   Tests whether you can adapt the Promise.all pattern and know when to use each combinator.
 * HOW:
 *   1. Return a new Promise with a `results` array and a `remaining` counter.
 *   2. Wrap each item with Promise.resolve(item).
 *   3. Handle BOTH outcomes: store a result object at the item's index.
 *   4. When the counter reaches 0, resolve with the results. Never call reject for an input.
 * EDGE CASES: empty input, plain values, mixed results, non iterable input, order.
 * COMPLEXITY: O(n) time and memory.
 */
import assert from "node:assert";

function promiseAllSettled(iterable) {
  return new Promise((resolve) => {
    // STEP 1: a non iterable throws here, inside the executor, so the promise rejects with TypeError.
    const items = [...iterable];
    const results = new Array(items.length);
    let remaining = items.length;

    if (remaining === 0) {
      resolve(results);
      return;
    }

    // STEP 2: one place that stores a result and counts down.
    const settle = (index, result) => {
      results[index] = result;
      remaining -= 1;
      if (remaining === 0) resolve(results);
    };

    items.forEach((item, index) => {
      // STEP 3: handle success AND failure. Both only store a result, neither rejects.
      // COMMON MISTAKE: calling reject in the second callback turns this into Promise.all.
      Promise.resolve(item).then(
        (value) => settle(index, { status: "fulfilled", value }),
        (reason) => settle(index, { status: "rejected", reason })
      );
    });
  });
}

// ---------- checks (throw if the implementation is wrong) ----------
// INTERVIEW TIP: compare with the native method on the same input, it proves the shape is right.
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function outcome(fn, makeInput) {
  try {
    return { ok: true, value: await fn(makeInput()) };
  } catch (error) {
    return { ok: false, name: error.name };
  }
}

async function main() {
  const mixed = await promiseAllSettled([Promise.resolve(1), Promise.reject("no"), 3]);
  console.log("1. mixed results:", JSON.stringify(mixed));
  assert.deepStrictEqual(mixed, [
    { status: "fulfilled", value: 1 },
    { status: "rejected", reason: "no" },
    { status: "fulfilled", value: 3 },
  ]);

  const empty = await promiseAllSettled([]);
  console.log("2. empty input:", empty);
  assert.deepStrictEqual(empty, []);

  const start = Date.now();
  const waited = await promiseAllSettled([delay(40, "slow"), Promise.reject(new Error("fast"))]);
  const elapsed = Date.now() - start;
  console.log("3. waits for the slow one:", waited.map((r) => r.status), elapsed >= 35);
  assert.deepStrictEqual(waited.map((r) => r.status), ["fulfilled", "rejected"]);
  assert.ok(elapsed >= 35, "must wait for every input");
  assert.strictEqual(waited[1].reason.message, "fast");

  // Order follows the input, not the finishing time.
  const ordered = await promiseAllSettled([delay(30, "a"), delay(5, "b")]);
  console.log("4. order kept:", ordered.map((r) => r.value));
  assert.deepStrictEqual(ordered.map((r) => r.value), ["a", "b"]);

  // It never rejects because of a rejected input.
  let rejected = false;
  await promiseAllSettled([Promise.reject(1), Promise.reject(2)]).catch(() => {
    rejected = true;
  });
  console.log("5. all inputs rejected, returned promise rejected:", rejected);
  assert.strictEqual(rejected, false);

  // Non iterable argument.
  const bad = await promiseAllSettled(5).catch((error) => error);
  console.log("6. non iterable rejects with:", bad.name);
  assert.ok(bad instanceof TypeError);

  // Same results as the native method.
  const inputs = [
    () => [1, Promise.reject(new Error("x")), delay(5, "y")],
    () => [],
    () => new Set([Promise.resolve("s")]),
    () => "hi",
    () => 7,
  ];
  for (const [i, makeInput] of inputs.entries()) {
    const ours = await outcome(promiseAllSettled, makeInput);
    const native = await outcome((x) => Promise.allSettled(x), makeInput);
    // Error objects are different instances, so compare their JSON form.
    assert.deepStrictEqual(JSON.stringify(ours), JSON.stringify(native), `input ${i} differs from native`);
  }
  console.log("7. same shape as native Promise.allSettled for", inputs.length, "inputs: true");
}

main()
  .then(() => console.log("All promiseAllSettled checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
