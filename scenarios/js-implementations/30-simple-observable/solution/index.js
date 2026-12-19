/**
 * WHAT:  A tiny Observable: lazy, can emit many values, can be cancelled, and
 *        supports teardown and a map operator.
 * WHY:   RxJS style streams appear everywhere (Angular, event streams). The
 *        question checks closures, state machines and cleanup discipline.
 * HOW:
 *   1. The constructor only stores subscribeFn (lazy).
 *   2. subscribe wraps the observer in a guard with a `closed` flag.
 *   3. The teardown returned by subscribeFn runs once on complete/error/unsubscribe.
 *   4. map returns a new Observable that forwards transformed values.
 * EDGE CASES: next after complete, double unsubscribe, subscribeFn throws,
 *   teardown returned after a synchronous complete, function as observer.
 * COMPLEXITY: O(1) per emitted value per operator.
 */
const assert = require("node:assert");

class Observable {
  #subscribeFn;

  // STEP 1: store only. COMMON MISTAKE: running it here makes it eager, not lazy.
  constructor(subscribeFn) {
    this.#subscribeFn = subscribeFn;
  }

  subscribe(observerOrFn) {
    // STEP 2: allow subscribe(fn) as a shortcut for { next: fn }.
    const target = typeof observerOrFn === "function" ? { next: observerOrFn } : observerOrFn ?? {};
    let closed = false;
    let teardown;

    // Run the cleanup at most once. Analogy: switching the lights off when leaving.
    const cleanup = () => {
      if (teardown) {
        const fn = teardown;
        teardown = undefined;
        fn();
      }
    };

    // STEP 3: the safe observer is a gate. After it closes nothing gets through.
    const observer = {
      next(value) {
        if (!closed) target.next?.(value);
      },
      error(err) {
        if (closed) return;
        closed = true;
        target.error?.(err);
        cleanup();
      },
      complete() {
        if (closed) return;
        closed = true;
        target.complete?.();
        cleanup();
      },
    };

    // STEP 4: run the producer. A throw becomes an error notification.
    try {
      const returned = this.#subscribeFn(observer);
      teardown = typeof returned === "function" ? returned : undefined;
      // INTERVIEW TIP: the producer may complete synchronously BEFORE returning
      // its teardown, so run it now if we are already closed.
      if (closed) cleanup();
    } catch (err) {
      observer.error(err);
    }

    return {
      unsubscribe() {
        closed = true;
        cleanup();
      },
    };
  }

  // STEP 5: operators return a NEW Observable that wraps the source.
  map(fn) {
    return new Observable((observer) => {
      const sub = this.subscribe({
        next: (value) => observer.next(fn(value)),
        error: (err) => observer.error(err),
        complete: () => observer.complete(),
      });
      return () => sub.unsubscribe(); // unsubscribing the child cancels the source
    });
  }
}

// ---- demo and checks ----
const source = new Observable((observer) => {
  observer.next(1);
  observer.next(2);
  observer.complete();
  observer.next(3); // ignored: the stream is complete
});
const values = [];
source.subscribe({ next: (v) => values.push(v), complete: () => values.push("done") });
assert.deepStrictEqual(values, [1, 2, "done"]);
console.log("1. values:", values.join(","));

const mappedValues = [];
source.map((x) => x * 10).subscribe((v) => mappedValues.push(v));
assert.deepStrictEqual(mappedValues, [10, 20]);
console.log("2. mapped:", mappedValues.join(","));

// laziness: nothing runs until subscribe, and each subscriber gets its own run
let runs = 0;
const lazy = new Observable((o) => {
  runs++;
  o.next("x");
});
assert.strictEqual(runs, 0);
lazy.subscribe(() => {});
lazy.subscribe(() => {});
assert.strictEqual(runs, 2);
console.log("3. lazy and cold, producer runs:", runs);

// unsubscribe stops values and runs the teardown exactly once
let ticks = 0;
let tornDown = 0;
let emit;
const manual = new Observable((o) => {
  emit = (v) => o.next(v);
  return () => tornDown++;
});
const sub = manual.subscribe(() => ticks++);
emit(1);
sub.unsubscribe();
sub.unsubscribe(); // second call is harmless
emit(2);
assert.strictEqual(ticks, 1);
assert.strictEqual(tornDown, 1);
console.log("4. unsubscribe: values", ticks, "teardown", tornDown);

// teardown on synchronous complete, and error handling
let completeTeardown = 0;
new Observable((o) => {
  o.complete();
  return () => completeTeardown++;
}).subscribe({});
assert.strictEqual(completeTeardown, 1);
console.log("5. teardown after sync complete:", completeTeardown);

const caught = [];
new Observable(() => {
  throw new Error("producer failed");
}).subscribe({ error: (e) => caught.push(e.message) });
assert.deepStrictEqual(caught, ["producer failed"]);
console.log("6. throw becomes error:", caught[0]);

// unsubscribing a mapped stream cancels the source
let sourceTorn = 0;
const chain = new Observable(() => () => sourceTorn++).map((x) => x);
chain.subscribe({}).unsubscribe();
assert.strictEqual(sourceTorn, 1);
console.log("7. map unsubscribe reaches the source:", sourceTorn);
