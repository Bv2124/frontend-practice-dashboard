/**
 * WHAT:  PubSub is a topic based message broker: subscribe, publish,
 *        subscribeOnce and clear, with isolated handler errors.
 * WHY:   Pub/sub is behind event buses, Redux-like stores and micro frontends.
 *        Interviewers want clean unsubscribe handling and safe iteration.
 * HOW:
 *   1. Map<topic, Set<handler>> stores subscribers.
 *   2. subscribe returns a closure that removes exactly that handler.
 *   3. publish iterates over a COPY and wraps each call in try/catch.
 * EDGE CASES: no subscribers, double unsubscribe, handler throws, unsubscribing
 *   inside a handler, same handler subscribed twice.
 * COMPLEXITY: subscribe/unsubscribe O(1), publish O(handlers of that topic).
 */
const assert = require("node:assert");

class PubSub {
  #topics = new Map();
  #onError;

  constructor({ onError } = {}) {
    this.#onError = onError ?? (() => {});
  }

  // STEP 1: a Set ignores duplicates and removes in O(1).
  subscribe(topic, handler) {
    if (!this.#topics.has(topic)) this.#topics.set(topic, new Set());
    this.#topics.get(topic).add(handler);

    // STEP 2: the unsubscribe closure remembers topic and handler.
    // INTERVIEW TIP: this "return a cleanup function" shape is the same as useEffect.
    return () => {
      const handlers = this.#topics.get(topic);
      if (!handlers) return; // already gone: calling twice is safe
      handlers.delete(handler);
      if (handlers.size === 0) this.#topics.delete(topic); // avoid leaking empty topics
    };
  }

  subscribeOnce(topic, handler) {
    const off = this.subscribe(topic, (data) => {
      off(); // remove first, then run
      handler(data);
    });
    return off;
  }

  publish(topic, data) {
    const handlers = this.#topics.get(topic);
    if (!handlers) return 0;
    let count = 0;
    // STEP 3: iterate a COPY. COMMON MISTAKE: looping the live Set while a
    // handler unsubscribes (or subscribes) changes what the loop sees.
    for (const handler of [...handlers]) {
      try {
        handler(data);
      } catch (err) {
        // STEP 4: one bad subscriber must not block the others.
        this.#onError(err, topic);
      }
      count++;
    }
    return count;
  }

  clear(topic) {
    if (topic === undefined) this.#topics.clear();
    else this.#topics.delete(topic);
  }
}

// ---- demo and checks ----
const errors = [];
const bus = new PubSub({ onError: (err, topic) => errors.push(topic + ":" + err.message) });
const received = [];
const off = bus.subscribe("news", (msg) => received.push(msg));

assert.strictEqual(bus.publish("news", "hello"), 1);
console.log("1. publish count: 1");

off();
off(); // second call is a no-op
assert.strictEqual(bus.publish("news", "again"), 0);
assert.deepStrictEqual(received, ["hello"]);
console.log("2. after unsubscribe: 0, received", JSON.stringify(received));

assert.strictEqual(bus.publish("other", 1), 0);
console.log("3. no subscribers: 0");

// once
let onceCalls = 0;
bus.subscribeOnce("once", () => onceCalls++);
bus.publish("once", 1);
bus.publish("once", 2);
assert.strictEqual(onceCalls, 1);
console.log("4. subscribeOnce ran:", onceCalls);

// error isolation
const after = [];
bus.subscribe("boom", () => {
  throw new Error("bad handler");
});
bus.subscribe("boom", (d) => after.push(d));
assert.strictEqual(bus.publish("boom", "x"), 2);
assert.deepStrictEqual(after, ["x"]);
assert.deepStrictEqual(errors, ["boom:bad handler"]);
console.log("5. error isolated:", errors[0], "| next handler got", after[0]);

// same handler twice is called once; unsubscribing inside a handler is safe
const same = () => after.push("same");
bus.subscribe("dup", same);
bus.subscribe("dup", same);
assert.strictEqual(bus.publish("dup"), 1);
const order = [];
const selfOff = bus.subscribe("self", () => {
  order.push("first");
  selfOff();
});
bus.subscribe("self", () => order.push("second"));
bus.publish("self");
bus.publish("self");
assert.deepStrictEqual(order, ["first", "second", "second"]);
console.log("6. duplicate and self removal:", order.join(","));

bus.clear();
assert.strictEqual(bus.publish("boom", 1), 0);
console.log("7. clear removes everything: 0");
