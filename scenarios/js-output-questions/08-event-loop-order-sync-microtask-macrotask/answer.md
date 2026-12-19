# Event loop order (sync, microtask, macrotask)

**JavaScript runs synchronous code first, then drains the microtask queue (promises, `queueMicrotask`), and only then takes the next macrotask (timers, I/O).**
Microtasks queued by other microtasks also run before the next macrotask.

## Analogy
A restaurant kitchen: the cook finishes the **current order** (sync), then handles every **quick sticky-note request** (microtasks) before taking the **next ticket** from the rail (macrotask).

## Output
```
1. script start
8. script end
5. promise then
7. queueMicrotask
6. microtask queued from a microtask
2. timeout 0 (macrotask)
3. microtask inside timeout
4. timeout 10 ms
```

## Key points
- Step 1: the whole script (all sync `console.log`) runs to the end.
- Step 2: the microtask queue is emptied completely, including microtasks added while it is running.
- Step 3: one macrotask (a timer callback) runs. After it, microtasks are drained again before the next timer.
- `setTimeout(fn, 0)` is never immediate: it is a macrotask, so even already-resolved promises run before it.
- A longer timer (10 ms) runs after a shorter one (0 ms), as expected.

## What to say in the interview
"First the call stack finishes the sync code. Then the event loop empties the microtask queue, which holds promise callbacks and queueMicrotask, including any microtasks they add. Only after that does it pick the next macrotask like a timer, and microtasks are drained again after each macrotask."

## Common mistakes
- Believing `setTimeout(fn, 0)` runs before a promise `.then`.
- Forgetting that microtasks scheduled inside a microtask still run before the next macrotask.
- Thinking promise executors (`new Promise(fn)`) run asynchronously. They run synchronously.

## Common follow-up questions
- Where does `process.nextTick` fit in Node's order?
- Can microtasks starve the event loop? How?
- How does this differ in the browser (rendering between macrotasks)?
