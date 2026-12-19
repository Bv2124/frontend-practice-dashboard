# LRU cache

**An LRU (least recently used) cache keeps a limited number of items and throws away the one that has not been touched for the longest time.** Browsers, CDNs and memoization use it.

## Analogy
A **small desk**: it holds 5 documents. Every document you use goes on top of the pile. When a 6th arrives, the one at the bottom (untouched longest) goes back to the cabinet.

## Key points
- A JS `Map` keeps insertion order, so the first key is the oldest.
- "Touch" = `delete(key)` then `set(key, value)`, which moves it to the end.
- Evict with `map.keys().next().value` (the first key).
- Everything is O(1) average: `Map` get, set, delete are hash operations.
- Classic language-agnostic answer: hash map + **doubly linked list** (move node to head, drop tail).
- Use `map.has(key)` instead of checking the value, because `undefined` or `0` may be valid values.

## What to say in the interview
"I use a Map because it is a hash table that also remembers insertion order. On `get` I delete and re-insert the key to mark it most recent. On `put` I do the same, then if the size is above capacity I delete the first key, which is the least recently used. All of it is O(1). Without relying on Map ordering I would use a hash map to nodes of a doubly linked list."

## Common mistakes
- Not refreshing the key on `get` (that is plain FIFO, not LRU).
- Evicting BEFORE checking whether the key already exists (loses an entry on update).
- Using `if (!value)` for hit detection, which fails for `0`, `""`, `false`.
- Using an array and `indexOf`, which is O(n).

## Common follow-up questions
- Implement it with a doubly linked list and a hash map.
- Add TTL, or an eviction callback.
- LRU vs LFU: when is frequency better than recency?
