# Functional setState

**The functional form `setState(prev => next)` computes the new state from the latest queued state instead of from the value captured in the current render.** It is the safe way to update state that depends on its previous value.

## Analogy
Direct form: three people each copy the number from the same whiteboard photo taken this morning, add 1, and write the result. Result: +1. Functional form: each person is told "add 1 to whatever is on the board right now". Result: +3.

## Key points
- A render is a snapshot. Inside a handler, `count` never changes, even after you call the setter.
- `setCount(count + 1)` three times queues "set to 1", "set to 1", "set to 1".
- `setCount(c => c + 1)` three times queues three updater functions. React runs them in order: 0 -> 1 -> 2 -> 3.
- It also fixes **stale closures** in timers, intervals, promises and async handlers, because the function does not read from the closure.
- Works for objects and arrays too: `setItems(list => [...list, item])`, `setUser(u => ({ ...u, age: u.age + 1 }))`.
- Updater functions must be **pure** (no side effects, no mutation). StrictMode calls them twice to catch mistakes.
- Direct form is fine when the new value does not depend on the old one (`setName(e.target.value)`).

## What to say in the interview
"State updates are based on the render snapshot, so `setCount(count + 1)` repeated in one handler only adds once, and a delayed update uses a stale value. I use the functional form `setCount(c => c + 1)` whenever the next state depends on the previous one, because React passes in the latest queued value."

## Common mistakes
- Expecting `count` to be updated on the next line after calling the setter.
- Mutating inside the updater (`prev.push(x); return prev`).
- Using the direct form in `setTimeout`, `setInterval` or after `await`.

## Common follow-up questions
- What happens with `setCount(5); setCount(c => c + 1)`? (6)
- What happens with `setCount(c => c + 1); setCount(5)`? (5)
- How does batching relate to this? (Several updates in one event are queued and processed together in one render.)
