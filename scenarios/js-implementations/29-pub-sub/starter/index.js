// Implement PubSub, then run and read the labelled output.

class PubSub {
  constructor({ onError } = {}) {
    // TODO: keep a Map<topic, Set<handler>> and store onError
  }

  subscribe(topic, handler) {
    // TODO: add the handler and return an unsubscribe function
    return () => {};
  }

  subscribeOnce(topic, handler) {
    // TODO: unsubscribe before calling handler
    return () => {};
  }

  publish(topic, data) {
    // TODO: call every handler with data (catch errors), return how many ran
    return undefined;
  }

  clear(topic) {
    // TODO: remove one topic or everything
  }
}

// ---- demo (do not change) ----
const bus = new PubSub();
const received = [];
const off = bus.subscribe("news", (msg) => received.push(msg));
console.log("1. publish count:", bus.publish("news", "hello"));
off();
console.log("2. after unsubscribe:", bus.publish("news", "again"));
console.log("3. received:", JSON.stringify(received));
console.log("4. no subscribers:", bus.publish("other", 1));
