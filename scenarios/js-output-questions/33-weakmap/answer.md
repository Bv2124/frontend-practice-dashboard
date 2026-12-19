# WeakMap

**A WeakMap is a key-value store whose keys are objects held "weakly": if nothing else references the key, the entry can be garbage collected.** Because of that, it cannot be listed or counted.

## Analogy
A **coat check where the ticket is the coat itself**. When the owner leaves with the coat (the object is gone), the clerk throws the tag away automatically. You can't ask the clerk "how many tags do you hold?" because it changes at any time.

## Output
```
1. secret
2. true false
3. TypeError
4. undefined undefined undefined
5. WeakMap { <items unknown> }
6. false
7. 2 []
```

## Key points
- Keys must be objects (or non-registered symbols). `wm.set("str", 1)` throws a `TypeError`.
- Lookup is by reference: `wm.has({ id: 1 })` is `false` for a new, equal-looking object.
- Only `get`, `set`, `has`, `delete` exist: no `size`, no `keys()`, no `forEach`, not iterable.
- Node shows `WeakMap { <items unknown> }`.
- Typical uses: private data per instance, caching computed results per object, tagging DOM nodes without leaks.
- A normal `Map` keeps its keys alive, which can cause memory leaks.
- Garbage collection timing is not predictable, so you cannot demonstrate it with reliable output.

## What to say in the interview
"A WeakMap holds its keys weakly, so it never stops an object from being garbage collected. That is why it has no size or iteration. I use it for per-object metadata or private state that should disappear with the object."

## Common mistakes
- Using a primitive as a key.
- Expecting to loop over a WeakMap.
- Choosing `Map` for per-DOM-node data and leaking memory.

## Common follow-up questions
- What is a `WeakSet` good for?
- Why is it not possible to know when an entry is removed?
