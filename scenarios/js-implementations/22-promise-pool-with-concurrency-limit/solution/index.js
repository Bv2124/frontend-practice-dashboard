/**
 * WHAT:  promisePool(tasks, limit) runs async tasks with at most `limit` in flight
 *        and returns the results in input order.
 * WHY:   Classic async interview question. It tests closures, shared state in
 *        async code and the difference between "all at once" and "controlled".
 * HOW:
 *   1. Create min(limit, tasks.length) workers.
 *   2. Each worker loops: take the next index, await that task, store result[index].
 *   3. Promise.all(workers) waits for everyone and rejects on the first error.
 * EDGE CASES: empty list, limit > tasks, rejection, invalid limit, order of results.
 * COMPLEXITY: O(n) time spent scheduling, at most `limit` promises in flight.
 */
const assert = require("node:assert");

async function promisePool(tasks, limit) {
  // STEP 1: validate. A limit of 0 would never start anything.
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError("limit must be >= 1");

  const results = new Array(tasks.length);
  let next = 0; // shared index. Safe because JS runs one chunk of code at a time.

  // STEP 2: a worker keeps taking work until the list is empty.
  // Analogy: a bank teller who calls the next customer as soon as one is done.
  async function worker() {
    while (next < tasks.length) {
      const index = next++; // claim the index BEFORE awaiting
      // STEP 3: store by index so the output order equals the input order.
      // COMMON MISTAKE: results.push(...) gives completion order, not input order.
      results[index] = await tasks[index]();
    }
  }

  // STEP 4: start the workers. INTERVIEW TIP: "tasks" are functions, because a
  // promise that already exists is already running and cannot be limited.
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

// ---- demo and checks ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let running = 0;
  let maxRunning = 0;
  const makeTask = (value, ms) => async () => {
    running++;
    maxRunning = Math.max(maxRunning, running);
    await sleep(ms);
    running--;
    return value;
  };

  const tasks = [makeTask("a", 30), makeTask("b", 10), makeTask("c", 10), makeTask("d", 10), makeTask("e", 10)];
  const results = await promisePool(tasks, 2);
  assert.deepStrictEqual(results, ["a", "b", "c", "d", "e"]);
  assert.strictEqual(maxRunning, 2);
  console.log("1. results in order:", results.join(","));
  console.log("2. max running at once:", maxRunning);

  assert.deepStrictEqual(await promisePool([], 3), []);
  console.log("3. empty list: []");

  running = 0;
  maxRunning = 0;
  const few = await promisePool([makeTask(1, 5), makeTask(2, 5)], 10);
  assert.deepStrictEqual(few, [1, 2]);
  assert.strictEqual(maxRunning, 2);
  console.log("4. limit bigger than tasks:", few.join(","), "max", maxRunning);

  await assert.rejects(
    promisePool([makeTask(1, 5), async () => { throw new Error("bad"); }], 2),
    { message: "bad" }
  );
  console.log("5. rejection propagates: bad");

  await assert.rejects(promisePool([makeTask(1, 1)], 0), RangeError);
  console.log("6. invalid limit rejected: RangeError");
}
main();
