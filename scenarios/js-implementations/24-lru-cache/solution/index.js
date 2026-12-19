/**
 * WHAT:  LRUCache with fixed capacity. Evicts the least recently used key.
 * WHY:   Classic data structure question. Tests whether you know Map keeps
 *        insertion order and can reach O(1) get and put.
 * HOW:
 *   1. A Map stores key -> value; its first key is the oldest.
 *   2. get: if present, delete and set again to move the key to the end.
 *   3. put: delete the key if present, set it, then evict the first key if over capacity.
 * EDGE CASES: update of an existing key (no eviction), falsy values (0, ""),
 *   missing keys, capacity 1.
 * COMPLEXITY: get O(1), put O(1) average, memory O(capacity).
 */
const assert = require("node:assert");

class LRUCache {
  #capacity;
  #map = new Map();

  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 1) throw new RangeError("capacity must be >= 1");
    this.#capacity = capacity;
  }

  get size() {
    return this.#map.size;
  }

  get(key) {
    // STEP 1: use has(), not a truthy check.
    // COMMON MISTAKE: `if (!value)` treats 0, "" and false as a miss.
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    // STEP 2: touch = remove and re-insert. It moves to the END (most recent).
    this.#map.delete(key);
    this.#map.set(key, value);
    return value;
  }

  put(key, value) {
    // STEP 3: delete first, so an update refreshes the position and cannot
    // trigger an eviction of another key.
    this.#map.delete(key);
    this.#map.set(key, value);
    // STEP 4: over capacity? Drop the FIRST key = least recently used.
    // INTERVIEW TIP: Map iteration order is insertion order by the spec.
    if (this.#map.size > this.#capacity) {
      const oldest = this.#map.keys().next().value;
      this.#map.delete(oldest);
    }
  }
}

// ---- demo and checks ----
const cache = new LRUCache(2);
cache.put("a", 1);
cache.put("b", 2);
assert.strictEqual(cache.get("a"), 1);
console.log("1. get a:", 1);

cache.put("c", 3); // b is the least recently used now
assert.strictEqual(cache.get("b"), undefined);
console.log("2. get b after eviction: undefined");

assert.strictEqual(cache.size, 2);
console.log("3. size:", cache.size);

cache.put("a", 10); // update: no eviction, c stays
assert.strictEqual(cache.get("a"), 10);
assert.strictEqual(cache.get("c"), 3);
assert.strictEqual(cache.size, 2);
console.log("4. update keeps both keys:", cache.get("a"), cache.get("c"));

// falsy values are real hits
const falsy = new LRUCache(2);
falsy.put("zero", 0);
falsy.put("empty", "");
assert.strictEqual(falsy.get("zero"), 0);
assert.strictEqual(falsy.get("empty"), "");
console.log("5. falsy values are hits:", falsy.get("zero"), JSON.stringify(falsy.get("empty")));

// a get refreshes recency: after reading "zero", "empty" is the oldest
falsy.get("zero"); // order is now: empty, zero
falsy.put("new", 1);
assert.strictEqual(falsy.get("empty"), undefined);
assert.strictEqual(falsy.get("zero"), 0);
console.log("6. get refreshes recency: empty evicted, zero kept");

// capacity 1
const one = new LRUCache(1);
one.put("x", 1);
one.put("y", 2);
assert.strictEqual(one.get("x"), undefined);
assert.strictEqual(one.get("y"), 2);
console.log("7. capacity 1:", one.get("y"));
