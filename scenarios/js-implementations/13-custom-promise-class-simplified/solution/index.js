/**
 * WHAT:  MyPromise, a simplified Promise (then / catch / finally / resolve / reject).
 * WHY:   Shows you understand states, async callbacks, chaining and the microtask queue.
 * HOW:
 *   1. State machine: pending -> fulfilled | rejected, once. A callback list holds waiting handlers.
 *   2. `then` returns a new promise and runs handlers in a microtask.
 *   3. A handler result goes through `#resolve`, which unwraps thenables.
 *   4. Missing handlers pass the value or error down the chain.
 * EDGE CASES: executor throws, resolve twice, thenables, self resolution, handlers added later.
 * COMPLEXITY: O(1) per then, O(h) to notify h handlers.
 */
import assert from "node:assert";

class MyPromise {
  // STEP 1: private state. Analogy: a buzzer that rings once.
  #state = "pending";
  #value = undefined;
  #callbacks = []; // functions waiting for the result

  constructor(executor) {
    // STEP 2: one shot resolve / reject. The first call "locks" the promise.
    let locked = false;
    const resolve = (value) => {
      if (locked) return;
      locked = true;
      this.#resolve(value);
    };
    const reject = (reason) => {
      if (locked) return;
      locked = true;
      this.#settle("rejected", reason);
    };

    try {
      executor(resolve, reject);
    } catch (error) {
      reject(error); // a throwing executor rejects (ignored if already resolved)
    }
  }

  // STEP 3: the resolution procedure. Decides how a value settles the promise.
  #resolve(x) {
    if (x === this) {
      this.#settle("rejected", new TypeError("Chaining cycle detected for promise"));
      return;
    }
    if (x !== null && (typeof x === "object" || typeof x === "function")) {
      let then;
      try {
        then = x.then;
      } catch (error) {
        this.#settle("rejected", error);
        return;
      }
      if (typeof then === "function") {
        // Thenable: follow it. Like the native Promise, call its `then` in a microtask.
        queueMicrotask(() => {
          let called = false;
          try {
            then.call(
              x,
              (y) => {
                if (called) return;
                called = true;
                this.#resolve(y); // y can be another thenable: unwrap again
              },
              (reason) => {
                if (called) return;
                called = true;
                this.#settle("rejected", reason);
              }
            );
          } catch (error) {
            if (!called) {
              called = true;
              this.#settle("rejected", error);
            }
          }
        });
        return;
      }
    }
    this.#settle("fulfilled", x);
  }

  #settle(state, value) {
    if (this.#state !== "pending") return;
    this.#state = state;
    this.#value = value;
    for (const callback of this.#callbacks) callback();
    this.#callbacks = [];
  }

  then(onFulfilled, onRejected) {
    // STEP 4: always return a NEW promise so calls can be chained.
    return new MyPromise((resolve, reject) => {
      const run = () => {
        // COMMON MISTAKE: running the handler synchronously. Promise callbacks are always async.
        queueMicrotask(() => {
          const fulfilled = this.#state === "fulfilled";
          const handler = fulfilled ? onFulfilled : onRejected;

          // STEP 5: no handler for this outcome: pass it down the chain.
          if (typeof handler !== "function") {
            fulfilled ? resolve(this.#value) : reject(this.#value);
            return;
          }
          // STEP 6: handler result fulfils the new promise, a throw rejects it.
          try {
            resolve(handler(this.#value));
          } catch (error) {
            reject(error);
          }
        });
      };

      // Already settled: schedule now. Still pending: wait in the list.
      if (this.#state === "pending") this.#callbacks.push(run);
      else run();
    });
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }

  finally(onFinally) {
    if (typeof onFinally !== "function") return this.then(onFinally, onFinally);
    // INTERVIEW TIP: finally does not change the result, it only waits for the callback.
    return this.then(
      (value) => MyPromise.resolve(onFinally()).then(() => value),
      (reason) =>
        MyPromise.resolve(onFinally()).then(() => {
          throw reason;
        })
    );
  }

  static resolve(value) {
    return value instanceof MyPromise ? value : new MyPromise((resolve) => resolve(value));
  }

  static reject(reason) {
    return new MyPromise((_, reject) => reject(reason));
  }
}

// ---------- checks (throw if the implementation is wrong) ----------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Runs the same program with the given Promise class and returns the order of the logs.
async function trace(P) {
  const log = [];
  P.resolve(1)
    .then((v) => {
      log.push("a1");
      return v + 1;
    })
    .then((v) => log.push("a2:" + v));
  P.resolve()
    .then(() => log.push("b1"))
    .then(() => log.push("b2"))
    .then(() => log.push("b3"));
  P.resolve()
    .then(() => P.resolve("x")) // returning a promise costs extra microtask ticks
    .then((v) => log.push("c:" + v));
  new P((resolve) => resolve("late")).then((v) => log.push("d:" + v));
  log.push("sync");
  await sleep(20);
  return log;
}

async function main() {
  // Basic value and chaining.
  const twenty = await new MyPromise((resolve) => setTimeout(() => resolve(2), 10)).then((n) => n * 10);
  console.log("1. chained value:", twenty);
  assert.strictEqual(twenty, 20);

  // Errors: executor throw, handler throw, pass through, catch and finally.
  const fromExecutor = await new MyPromise(() => {
    throw new Error("executor");
  }).catch((e) => e.message);
  assert.strictEqual(fromExecutor, "executor");

  const events = [];
  const recovered = await MyPromise.reject(new Error("x"))
    .then(() => "skipped") // no rejection handler here: error passes through
    .catch((e) => e.message)
    .finally(() => events.push("finally"));
  console.log("2. catch + finally:", recovered, events);
  assert.strictEqual(recovered, "x");
  assert.deepStrictEqual(events, ["finally"]);

  const thrown = await MyPromise.resolve(1)
    .then(() => {
      throw new Error("in handler");
    })
    .catch((e) => e.message);
  assert.strictEqual(thrown, "in handler");

  // A promise settles once.
  const once = await new MyPromise((resolve, reject) => {
    resolve("first");
    resolve("second");
    reject(new Error("ignored"));
  });
  console.log("3. settles once:", once);
  assert.strictEqual(once, "first");

  // Handlers always run asynchronously.
  const order = [];
  MyPromise.resolve(1).then(() => order.push("then"));
  order.push("sync");
  await sleep(5);
  console.log("4. order:", order);
  assert.deepStrictEqual(order, ["sync", "then"]);

  // Missing handlers pass the value along. Several then calls keep their order.
  const passed = await MyPromise.resolve("v").then().then(undefined, undefined);
  assert.strictEqual(passed, "v");
  const many = [];
  const shared = new MyPromise((resolve) => setTimeout(() => resolve("go"), 5));
  shared.then(() => many.push(1));
  shared.then(() => many.push(2));
  shared.then(() => many.push(3));
  await sleep(30);
  console.log("5. several handlers in order:", many);
  assert.deepStrictEqual(many, [1, 2, 3]);

  // Returning a promise or a thenable: the chain waits for it.
  const nested = await MyPromise.resolve(1).then((n) => new MyPromise((resolve) => setTimeout(() => resolve(n + 1), 10)));
  const fromThenable = await MyPromise.resolve(1).then(() => ({ then: (resolve) => resolve("thenable") }));
  const fromNative = await MyPromise.resolve(1).then(() => Promise.resolve("native"));
  console.log("6. unwrapped:", nested, fromThenable, fromNative);
  assert.deepStrictEqual([nested, fromThenable, fromNative], [2, "thenable", "native"]);

  // finally keeps the outcome, but a throwing finally wins.
  const kept = await MyPromise.resolve("keep").finally(() => "ignored");
  const overridden = await MyPromise.resolve("keep")
    .finally(() => {
      throw new Error("from finally");
    })
    .catch((e) => e.message);
  console.log("7. finally:", kept, overridden);
  assert.strictEqual(kept, "keep");
  assert.strictEqual(overridden, "from finally");

  // Self resolution is an error.
  const self = MyPromise.resolve(1).then(() => self);
  const selfError = await self.catch((e) => e);
  console.log("8. resolving with itself:", selfError.name);
  assert.ok(selfError instanceof TypeError);

  // Statics.
  const existing = MyPromise.resolve(5);
  assert.strictEqual(MyPromise.resolve(existing), existing);
  assert.strictEqual(await MyPromise.reject("no").catch((r) => r), "no");

  // It must interleave with other chains exactly like the native Promise.
  const mine = await trace(MyPromise);
  const native = await trace(Promise);
  console.log("9. same order as native Promise:", mine.join(" "));
  assert.deepStrictEqual(mine, native);
  // INTERVIEW TIP: mention that the order proves your microtask usage is right.
}

main()
  .then(() => console.log("All MyPromise checks passed"))
  .catch((error) => {
    console.log("FAIL:", error.message);
    process.exitCode = 1;
  });
