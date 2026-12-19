# LRU cache

Implement `LRUCache` with a fixed capacity. When it is full and a new key is added, it evicts the **least recently used** entry.

## API

| Method | Behaviour |
|---|---|
| `new LRUCache(capacity)` | `capacity` is a positive integer. |
| `get(key)` | Returns the value, or `undefined` if missing. A hit makes the key the **most recently used**. |
| `put(key, value)` | Inserts or updates. The key becomes the most recently used. If the size exceeds `capacity`, remove the least recently used key. |
| `size` | Current number of entries. |

Both `get` and `put` must run in **O(1)** average time.

## Example (capacity 2)

| Call | Cache (oldest to newest) | Result |
|---|---|---|
| `put("a", 1)` | a | |
| `put("b", 2)` | a, b | |
| `get("a")` | b, a | `1` |
| `put("c", 3)` | a, c (b evicted) | |
| `get("b")` | a, c | `undefined` |
| `put("a", 10)` | c, a | updates, no eviction |
