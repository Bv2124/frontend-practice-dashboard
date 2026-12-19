/**
 * WHAT:  A minimal EventEmitter with on, off, once and emit.
 * WHY:   Interviewers use it to check closures, data structures and
 *        "what happens while I am looping" thinking. Node, the DOM and
 *        most UI libraries are built on this idea.
 * HOW:
 *   1. A Map holds event name -> array of listener functions.
 *   2. on pushes, off filters, emit loops over a COPY of the array.
 *   3. once wraps the callback in a function that unsubscribes itself first.
 * EDGE CASES: emit with no listeners, off of an unknown listener,
 *   a listener that removes itself while emitting, off(event, originalFn) for once.
 * COMPLEXITY: on O(1), off O(n listeners), emit O(n listeners).
 */
const assert = require("node:assert");

class EventEmitter {
  // STEP 1: one Map for all events. Analogy: a phone book, name -> numbers to call.
  #listeners = new Map();

  on(event, fn) {
    // STEP 2: create the array the first time, then push.
    const list = this.#listeners.get(event) ?? [];
    list.push(fn);
    this.#listeners.set(event, list);
    return this; // INTERVIEW TIP: returning this makes e.on(a).on(b) possible.
  }

  off(event, fn) {
    const list = this.#listeners.get(event);
    if (!list) return this; // unknown event: nothing to do
    // STEP 3: match the function itself OR the original behind a once wrapper.
    const rest = list.filter((l) => l !== fn && l.original !== fn);
    // Drop the key when empty so unused event names do not pile up.
    if (rest.length) this.#listeners.set(event, rest);
    else this.#listeners.delete(event);
    return this;
  }

  once(event, fn) {
    // STEP 4: wrapper = a listener that removes itself and then calls fn.
    const wrapper = (...args) => {
      this.off(event, wrapper); // unsubscribe FIRST, so re-entrant emits are safe
      fn(...args);
    };
    wrapper.original = fn; // lets off(event, fn) cancel a once listener
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    const list = this.#listeners.get(event);
    if (!list || list.length === 0) return false;
    // STEP 5: loop over a copy.
    // COMMON MISTAKE: looping the live array. A listener calling off()
    // would shift the array and the next listener would be skipped.
    for (const fn of [...list]) fn(...args);
    return true;
  }
}

// ---- demo and checks ----
const e = new EventEmitter();
const calls = [];
const a = (...args) => calls.push(["a", ...args]);

assert.strictEqual(e.on("x", a), e);
console.log("1. on returns this: true");

assert.strictEqual(e.emit("x", 1, 2), true);
assert.deepStrictEqual(calls, [["a", 1, 2]]);
console.log("2. emit passes args:", JSON.stringify(calls));

assert.strictEqual(e.emit("nobody"), false);
console.log("3. emit without listeners: false");

calls.length = 0;
e.once("y", a);
e.emit("y", "first");
e.emit("y", "second");
assert.deepStrictEqual(calls, [["a", "first"]]);
console.log("4. once ran once:", JSON.stringify(calls));

// off cancels a once listener through the original function
const onceFn = () => calls.push(["never"]);
e.once("z", onceFn).off("z", onceFn);
assert.strictEqual(e.emit("z"), false);
console.log("5. off cancels once: true");

// a listener removing itself must not make the next listener skip
const order = [];
const first = () => {
  order.push("first");
  e.off("w", first);
};
e.on("w", first).on("w", () => order.push("second"));
e.emit("w");
e.emit("w");
assert.deepStrictEqual(order, ["first", "second", "second"]);
console.log("6. self removal is safe:", order.join(","));

e.off("w", () => {}); // unknown listener: no error
e.off("unknown", a); // unknown event: no error
console.log("7. off unknown is a no-op");
