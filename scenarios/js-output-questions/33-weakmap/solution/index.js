/**
 * WHAT:  Shows what a WeakMap can and cannot do, and the private data pattern.
 * WHY:   Tests understanding of references, garbage collection and Map vs WeakMap.
 * HOW:
 *   1. WeakMap keys are objects compared by reference.
 *   2. Entries do not keep the key alive.
 *   3. That is why there is no size and no iteration.
 * EDGE CASES: primitive keys throw, equal-looking objects are different keys.
 */

// STEP 1: basic use. The key is an object, compared by reference.
const wm = new WeakMap();
const key = { id: 1 };
wm.set(key, "secret");
console.log("1.", wm.get(key));

// STEP 2: a different object with the same shape is a different key.
// COMMON MISTAKE: expecting structural equality like in a database.
console.log("2.", wm.has(key), wm.has({ id: 1 }));

// STEP 3: primitives are not allowed as keys (they cannot be "collected").
try {
  wm.set("str", 1);
} catch (error) {
  console.log("3.", error.constructor.name);
}

// STEP 4: no size, no keys(), no iterator. Entries can vanish at any time.
console.log("4.", wm.size, typeof wm.keys, typeof wm[Symbol.iterator]);

// STEP 5: Node cannot show the contents either.
console.log("5.", wm);

// STEP 6: delete works like in a Map.
wm.delete(key);
console.log("6.", wm.has(key));

// STEP 7: a classic use. Private data per instance, invisible from outside.
// Analogy: the data sits in a safe in the back office, not on the object.
const priv = new WeakMap();
class Counter {
  constructor() {
    priv.set(this, { count: 0 });
  }
  inc() {
    priv.get(this).count++;
    return this;
  }
  get value() {
    return priv.get(this).count;
  }
}
const counter = new Counter();
counter.inc().inc();
// INTERVIEW TIP: when the Counter is garbage collected, its entry goes too.
console.log("7.", counter.value, Object.keys(counter));
