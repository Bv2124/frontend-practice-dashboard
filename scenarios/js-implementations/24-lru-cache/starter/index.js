// Implement LRUCache, then run and read the labelled output.

class LRUCache {
  constructor(capacity) {
    // TODO: store capacity and create a Map (it remembers insertion order)
  }

  get size() {
    // TODO: return the number of entries
    return undefined;
  }

  get(key) {
    // TODO: return the value (or undefined) and mark the key most recently used
    return undefined;
  }

  put(key, value) {
    // TODO: insert or update, mark most recent, evict the oldest if over capacity
  }
}

// ---- demo (do not change) ----
const cache = new LRUCache(2);
cache.put("a", 1);
cache.put("b", 2);
console.log("1. get a:", cache.get("a"));
cache.put("c", 3); // evicts b
console.log("2. get b after eviction:", cache.get("b"));
console.log("3. size:", cache.size);
