/**
 * WHAT:  TaskQueue runs async tasks in FIFO order with a concurrency limit.
 *        Tasks can be added at any time and each add() returns its own promise.
 * WHY:   Shows you can manage shared state across promises: a pump loop,
 *        slot accounting and error isolation. Used for uploads, rate limits.
 * HOW:
 *   1. add() stores { task, resolve, reject } and calls the pump.
 *   2. #pump() starts jobs while running < concurrency.
 *   3. When a job settles, free the slot and pump again.
 *   4. onIdle() waits until running === 0 and nothing is waiting.
 * EDGE CASES: failing tasks, sync tasks, already idle queue, concurrency > 1.
 * COMPLEXITY: add O(1) (shift is O(n) on huge arrays, a head index would fix it).
 */
const assert = require("node:assert");

class TaskQueue {
  #concurrency;
  #waiting = [];
  #running = 0;
  #idleResolvers = [];

  constructor(concurrency = 1) {
    this.#concurrency = concurrency;
  }

  get size() {
    return this.#waiting.length;
  }

  get pending() {
    return this.#running;
  }

  // STEP 1: every task gets its own promise. Analogy: a receipt per customer.
  add(task) {
    return new Promise((resolve, reject) => {
      this.#waiting.push({ task, resolve, reject });
      this.#pump();
    });
  }

  onIdle() {
    if (this.#running === 0 && this.#waiting.length === 0) return Promise.resolve();
    return new Promise((resolve) => this.#idleResolvers.push(resolve));
  }

  // STEP 2: the pump starts as many jobs as there is room for.
  #pump() {
    while (this.#running < this.#concurrency && this.#waiting.length > 0) {
      const { task, resolve, reject } = this.#waiting.shift();
      this.#running++;
      // Promise.resolve().then(task) also catches synchronous throws.
      Promise.resolve()
        .then(task)
        .then(resolve, reject) // the error goes to THIS job's promise only
        .finally(() => {
          // STEP 3: free the slot on success AND failure, then pump again.
          // COMMON MISTAKE: only freeing the slot on success. One error would
          // lock the queue forever.
          this.#running--;
          this.#pump();
        });
    }
    // STEP 4: tell onIdle() callers when everything is done.
    if (this.#running === 0 && this.#waiting.length === 0) {
      this.#idleResolvers.splice(0).forEach((done) => done());
    }
  }
}

// ---- demo and checks ----
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const q = new TaskQueue(1);
  const log = [];
  const job = (name, ms) => async () => {
    log.push("start " + name);
    await sleep(ms);
    log.push("end " + name);
    return name;
  };

  const pa = q.add(job("A", 20));
  const pb = q.add(job("B", 5));
  const pc = q.add(job("C", 5));
  // INTERVIEW TIP: size/pending are observable state, great for testing the queue.
  assert.strictEqual(q.pending, 1);
  assert.strictEqual(q.size, 2);
  await q.onIdle();
  assert.deepStrictEqual(log, ["start A", "end A", "start B", "end B", "start C", "end C"]);
  assert.deepStrictEqual(await Promise.all([pa, pb, pc]), ["A", "B", "C"]);
  console.log("1. serial order:", log.join(" | "));

  // failures stay inside their own promise
  const failing = q.add(async () => {
    throw new Error("nope");
  });
  const after = q.add(() => "still works");
  await assert.rejects(failing, { message: "nope" });
  assert.strictEqual(await after, "still works");
  console.log("2. failure isolated, next task result:", await after);

  // synchronous task and synchronous throw
  assert.strictEqual(await q.add(() => 5), 5);
  await assert.rejects(q.add(() => { throw new Error("sync"); }), { message: "sync" });
  console.log("3. sync task and sync throw handled");

  // concurrency 2: two at once
  const q2 = new TaskQueue(2);
  let running = 0;
  let max = 0;
  const tracked = () => async () => {
    max = Math.max(max, ++running);
    await sleep(10);
    running--;
  };
  [1, 2, 3, 4].forEach(() => q2.add(tracked()));
  await q2.onIdle();
  assert.strictEqual(max, 2);
  console.log("4. max concurrent with concurrency 2:", max);

  await new TaskQueue().onIdle(); // idle queue resolves at once
  console.log("5. idle queue resolves at once");
}
main();
