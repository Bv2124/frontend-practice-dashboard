/**
 * WHAT:  series(tasks) runs async tasks one after another. parallel(tasks)
 *        starts all of them at once. Both resolve with ordered results.
 * WHY:   Tests understanding of when promises START, `await` in loops, and
 *        Promise.all. A very common async interview warm up.
 * HOW:
 *   1. series: for...of with await. Next task starts after the previous ends.
 *   2. parallel: map every task to a started promise, then Promise.all.
 *   3. Both call tasks through an async wrapper so sync throws become rejections.
 * EDGE CASES: empty array, plain value tasks, a failing task, sync throw,
 *   series must NOT start tasks after a failure.
 * COMPLEXITY: series time = sum of tasks, parallel time = slowest task.
 */
const assert = require("node:assert");

// Wrapper: calling a task through an async function turns a sync throw into a rejection.
const run = async (task) => task();

async function series(tasks) {
  const results = [];
  // STEP 1: await INSIDE a for...of loop. Analogy: one cashier, one customer at a time.
  // COMMON MISTAKE: tasks.forEach(async ...) does not wait, so it is not sequential.
  for (const task of tasks) {
    results.push(await run(task)); // a rejection exits the loop: later tasks never start
  }
  return results;
}

async function parallel(tasks) {
  // STEP 2: map STARTS every task right now. Analogy: all tills open at once.
  const promises = tasks.map((task) => run(task));
  // STEP 3: Promise.all keeps the INPUT order and rejects on the first error.
  // INTERVIEW TIP: the other tasks keep running after a rejection; a promise
  // cannot be cancelled. Mention allSettled and AbortController.
  return Promise.all(promises);
}

// ---- demo and checks ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const events = [];
  const task = (name, ms) => async () => {
    events.push("start " + name);
    await sleep(ms);
    events.push("end " + name);
    return name;
  };

  const s = await series([task("A", 30), task("B", 10), task("C", 20)]);
  assert.deepStrictEqual(s, ["A", "B", "C"]);
  assert.deepStrictEqual(events, ["start A", "end A", "start B", "end B", "start C", "end C"]);
  console.log("1. series results:", s.join(","));
  console.log("2. series events:", events.join(" | "));

  events.length = 0;
  const p = await parallel([task("A", 30), task("B", 10), task("C", 20)]);
  assert.deepStrictEqual(p, ["A", "B", "C"]); // input order, not finish order
  assert.deepStrictEqual(events, ["start A", "start B", "start C", "end B", "end C", "end A"]);
  console.log("3. parallel results:", p.join(","));
  console.log("4. parallel events:", events.join(" | "));

  // series stops at the first failure and never starts C
  events.length = 0;
  await assert.rejects(
    series([task("A", 5), async () => { throw new Error("fail"); }, task("C", 5)]),
    { message: "fail" }
  );
  assert.deepStrictEqual(events, ["start A", "end A"]);
  console.log("5. series stops on failure:", events.join(" | "));

  // parallel rejects on the first failure
  await assert.rejects(parallel([task("A", 5), async () => { throw new Error("boom"); }]), { message: "boom" });
  console.log("6. parallel rejects: boom");

  // empty, plain values and sync throws
  assert.deepStrictEqual(await series([]), []);
  assert.deepStrictEqual(await parallel([]), []);
  assert.deepStrictEqual(await series([() => 1, () => 2]), [1, 2]);
  assert.deepStrictEqual(await parallel([() => 1, async () => 2]), [1, 2]);
  await assert.rejects(series([() => { throw new Error("sync"); }]), { message: "sync" });
  console.log("7. empty, plain values and sync throw handled");
}
main();
