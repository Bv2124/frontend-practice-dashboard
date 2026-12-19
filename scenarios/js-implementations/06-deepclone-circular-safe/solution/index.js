/**
 * WHAT:  deepClone(value) makes a full copy that is safe for circular references.
 * WHY:   Tests recursion, reference vs value, WeakMap, and knowledge of the JSON.stringify trap.
 * HOW:
 *   1. Primitives and functions are returned directly.
 *   2. A WeakMap remembers original -> clone, so cycles and shared objects are handled.
 *   3. Pick the right empty container (Date, RegExp, Map, Set, Array, Object).
 *   4. Store the container in the map BEFORE cloning children, then clone the children.
 * EDGE CASES: cycles, shared references, symbol keys, undefined values, prototypes, Map keys.
 * COMPLEXITY: O(n) time and memory, n = number of nodes (each node is cloned once).
 */
import assert from "node:assert";

function ownKeys(obj) {
  // Own enumerable string keys + own enumerable symbol keys.
  return Reflect.ownKeys(obj).filter((key) => Object.prototype.propertyIsEnumerable.call(obj, key));
}

function deepClone(value, seen = new WeakMap()) {
  // STEP 1: primitives, null and functions need no copy.
  // COMMON MISTAKE: `typeof null === "object"`, so check for null first.
  if (value === null || typeof value !== "object") return value;

  // STEP 2: already cloned? Reuse it. This stops cycles and keeps shared references.
  if (seen.has(value)) return seen.get(value);

  // STEP 3: built in types that need their own constructor.
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) {
    const copy = new RegExp(value.source, value.flags);
    copy.lastIndex = value.lastIndex;
    return copy;
  }
  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy); // register first, then fill
    value.forEach((v, k) => copy.set(deepClone(k, seen), deepClone(v, seen)));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    value.forEach((v) => copy.add(deepClone(v, seen)));
    return copy;
  }

  // STEP 4: arrays and objects. Keep the prototype so class instances stay instances.
  const copy = Array.isArray(value) ? new Array(value.length) : Object.create(Object.getPrototypeOf(value));
  // INTERVIEW TIP: say "I register the clone before copying children, that is what makes cycles safe".
  seen.set(value, copy);

  // STEP 5: clone every own enumerable key (symbols included).
  for (const key of ownKeys(value)) {
    copy[key] = deepClone(value[key], seen);
  }
  return copy;
}

// ---------- checks (throw if the implementation is wrong) ----------
function main() {
  const original = {
    name: "root",
    nested: { list: [1, { deep: true }] },
    when: new Date(0),
    pattern: /ab+c/gi,
    nothing: undefined,
    [Symbol.for("tag")]: "sym",
  };
  original.self = original;
  const copy = deepClone(original);

  console.log("1. different object:", copy !== original);
  assert.notStrictEqual(copy, original);
  assert.notStrictEqual(copy.nested, original.nested);
  assert.notStrictEqual(copy.nested.list[1], original.nested.list[1]);
  assert.deepStrictEqual(copy.nested.list, [1, { deep: true }]);

  console.log("2. circular reference points to the clone:", copy.self === copy);
  assert.strictEqual(copy.self, copy);
  assert.notStrictEqual(copy.self, original);

  console.log("3. Date copied:", copy.when instanceof Date && copy.when !== original.when);
  assert.ok(copy.when instanceof Date);
  assert.notStrictEqual(copy.when, original.when);
  assert.strictEqual(copy.when.getTime(), 0);

  assert.ok(copy.pattern instanceof RegExp && copy.pattern !== original.pattern);
  assert.strictEqual(copy.pattern.flags, "gi");

  console.log("4. undefined key and symbol key kept:", "nothing" in copy, copy[Symbol.for("tag")]);
  assert.ok("nothing" in copy);
  assert.strictEqual(copy[Symbol.for("tag")], "sym");

  // Changing the copy must not touch the original.
  copy.nested.list.push(99);
  assert.strictEqual(original.nested.list.length, 2);

  // Map and Set are cloned deeply.
  const inner = { x: 1 };
  const map = deepClone(new Map([["k", inner]]));
  console.log("5. Map value cloned:", map.get("k") !== inner, map.get("k").x);
  assert.ok(map instanceof Map);
  assert.notStrictEqual(map.get("k"), inner);
  assert.strictEqual(map.get("k").x, 1);

  const set = deepClone(new Set([inner]));
  assert.ok(set instanceof Set);
  assert.notStrictEqual([...set][0], inner);

  // Shared references stay shared inside the clone.
  const shared = { id: 1 };
  const twice = deepClone({ a: shared, b: shared });
  console.log("6. shared reference kept:", twice.a === twice.b, twice.a !== shared);
  assert.strictEqual(twice.a, twice.b);
  assert.notStrictEqual(twice.a, shared);

  // Cycle through an array and a Map.
  const loop = { list: [] };
  loop.list.push(loop);
  const m2 = new Map();
  m2.set("me", m2);
  const loopCopy = deepClone(loop);
  const mapCopy = deepClone(m2);
  console.log("7. cycles in array and Map:", loopCopy.list[0] === loopCopy, mapCopy.get("me") === mapCopy);
  assert.strictEqual(loopCopy.list[0], loopCopy);
  assert.strictEqual(mapCopy.get("me"), mapCopy);

  // Class instances keep their prototype. Functions and primitives pass through.
  class Point {
    constructor(x) {
      this.x = x;
    }
    double() {
      return this.x * 2;
    }
  }
  const point = deepClone(new Point(4));
  console.log("8. prototype kept:", point instanceof Point, point.double());
  assert.ok(point instanceof Point);
  assert.strictEqual(point.double(), 8);
  const fn = () => 1;
  assert.strictEqual(deepClone(fn), fn);
  assert.strictEqual(deepClone(5), 5);
  assert.strictEqual(deepClone(null), null);
}

main();
console.log("All deepClone checks passed");
