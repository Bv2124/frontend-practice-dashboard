# EventEmitter

**An EventEmitter keeps a map of event names to listener functions and calls them when the event is emitted.** It is the building block behind Node streams, DOM events and many UI libraries.

## Analogy
A **radio station**: listeners tune in (`on`), tune out (`off`), and when the station broadcasts (`emit`) everybody tuned in hears it. `once` is a listener who switches the radio off after the first song.

## Key points
- Data structure: `Map<string, Function[]>`. Lookup by event is O(1), emit is O(number of listeners).
- `emit` iterates over a **copy** (`[...list]`), because listeners may call `off` while it runs.
- `once` wraps the callback in a function that removes itself first, then calls the original. Store the original on the wrapper (`wrapper.original = fn`) so `off(event, fn)` can find it.
- `on` and `off` return `this` for chaining. `emit` returns a boolean.
- Remove the Map key when the last listener goes, so unused event names do not leak.

## What to say in the interview
"I store listeners in a Map of arrays. `emit` copies the array before looping so removals during emit are safe. `once` is a wrapper that unsubscribes itself before calling the real callback, and I keep a pointer to the original function so `off` still works."

## Common mistakes
- Looping over the live array while a listener removes itself (skips the next listener).
- `once` that cannot be removed with `off(event, originalFn)`.
- Forgetting to return `this`, which breaks chaining.
- Using one shared array for all events.

## Common follow-up questions
- What happens if a listener throws? (Node: the exception propagates and later listeners do not run.)
- How would you add `prependListener` or a max listeners warning?
- How is this different from `addEventListener`?
