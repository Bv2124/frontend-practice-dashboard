# useTransition and useDeferredValue

**Both hooks let you mark a state update as non-urgent, so React keeps urgent interactions (typing, clicking) responsive and renders the slow update in the background.** The slow render is interruptible: if new urgent input arrives, React abandons it and starts over.

## Analogy
A restaurant kitchen. Drinks (typing) must go out right away. A slow roast (big list) is cooked on the side, and if the waiter has a new urgent order, the cook pauses the roast instead of making everyone wait.

## Key points
- **`useTransition`** gives `[isPending, startTransition]`. You wrap the **state update** you control: `startTransition(() => setTab("posts"))`. `isPending` tells you the transition is in progress.
- **`useDeferredValue(value)`** returns a lagging copy of a value. Use it when you **do not control the update** (the value is a prop or comes from somewhere else) or you just want a deferred copy.
- During the transition React keeps showing the **old UI** (no Suspense fallback flash if the content suspends) and prepares the new UI off screen.
- The work is **interruptible**, unlike debouncing, which only delays the start and then blocks the main thread just the same.
- The expensive child must be **memoized** (`memo`), or it re-renders for the urgent update anyway.
- The update inside `startTransition` must be **synchronous** (no `await` before the setState). Transition updates are not for controlled input values: keep the input's `value` urgent.
- Compare with debounce: debounce adds fixed delay and still blocks; transitions adapt to device speed and can be interrupted.
- Real fixes still matter: virtualise long lists, avoid unnecessary work. Transitions hide slowness, they do not remove it.
- Works with Suspense: a transition that suspends keeps the old content instead of showing the fallback.

```jsx
const deferred = useDeferredValue(query);
const stale = query !== deferred;
<MemoList query={deferred} style={{ opacity: stale ? 0.5 : 1 }} />;
```

## What to say in the interview
"I keep urgent state, like the input value, as normal state. For the slow part I either defer the value with useDeferredValue and memoize the child, or wrap the state setter in startTransition and use isPending for feedback. React renders the slow update in the background and can interrupt it, which is better than debouncing. I would still look at virtualising the list."

## Common mistakes
- Not memoizing the slow component, so deferral has no effect.
- Wrapping the input's own `setState` in a transition: the field lags and feels broken.
- Using `async/await` inside `startTransition` and expecting the later `setState` to count as a transition.
- Thinking it makes code faster. It only changes priority.
- Forgetting a pending indicator, so users do not know something is updating.

## Common follow-up questions
- Does useDeferredValue debounce?
- How do transitions interact with Suspense and routing?
- What does `startTransition` (the standalone import) do compared to the hook?
- How would you virtualise this list instead?
