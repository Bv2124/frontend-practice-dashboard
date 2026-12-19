# useEffect with cleanup

**`useEffect` runs code after React has rendered, to sync with something outside React (the document, a listener, a timer).** The function it returns is the cleanup, and the dependency array decides when the effect runs again.

## Analogy
An effect is **moving into a rented flat**: you set things up (connect the internet, `add` the listener) when you arrive, and the cleanup is the **checkout**: you switch it all off when you leave, or before you set up again in a new flat.

## Key points
- Effects run after paint, never during render.
- Dependency array: no array = after every render; `[]` = once after mount; `[a, b]` = when `a` or `b` change.
- Cleanup runs before the effect re-runs and when the component unmounts.
- Always clean up listeners, timers and subscriptions, or they leak.
- Define the handler inside the effect so `add` and `remove` use the **same** function.
- Use the functional setter (`setCount(c => c + 1)`) to keep `[]` honest.
- In dev, StrictMode mounts, unmounts and mounts again to expose missing cleanup.

## What to say in the interview
"I use `useEffect` for synchronising with the outside world. I list every value the effect reads in the dependency array. If the effect subscribes to something, it returns a cleanup, for example `removeEventListener`, so nothing leaks on unmount or re-run. StrictMode runs it twice in dev to check exactly that."

## Common mistakes
- Forgetting the cleanup (leaked listeners, timers that keep ticking).
- Missing dependencies, which causes stale values.
- Removing a different function than the one added (a new arrow function in the cleanup).
- Using an effect for something that can be computed during render.

## Syntax cheat sheet
```jsx
useEffect(() => {
  document.title = `Keys: ${count}`;
}, [count]);                                   // re-run when count changes

useEffect(() => {
  const onKeyDown = () => setCount((c) => c + 1);
  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);   // cleanup
}, []);                                        // subscribe once
```
Why: the array says when to re-sync, and the returned function undoes exactly what the effect did.

## Common follow-up questions
- Why is the effect callback not allowed to be `async`?
- What is a stale closure and how do the deps array and functional updates prevent it?
- When should you NOT use an effect? (derived state, event handlers)
