# Race condition in a fetch effect and its fix

**A race condition happens when two async requests overlap and the older one finishes last, so stale data overwrites fresh data.** The fix is to make each effect run ignore (or cancel) everything that belongs to a previous run.

## Analogy
You order a coffee, then change your mind and order tea. If the barista hands over whichever drink is ready first, you may get the coffee last and drink the wrong thing. The fix is to cancel the old order, or at least throw away its drink when it arrives.

## Key points
- Network time is not ordered. Request 1 can finish after request 2.
- Each effect run is a **closure** with its own variables. The cleanup function returned from the effect runs **before the next run** and on unmount. That is where you mark the old run as stale.
- **Ignore flag**: `let ignore = false; ... if (!ignore) setState(...); return () => { ignore = true; }`. Works with any async source, even ones you cannot cancel.
- **AbortController**: `fetch(url, { signal })`; cleanup calls `controller.abort()`. It stops the network work and rejects with `AbortError`, which you must not treat as a real error.
- Use both: abort saves bandwidth, the flag protects state if something slips through.
- A reasonable alternative is to store the `query` with the response and compare it with the current query before using it.
- **StrictMode** mounts, unmounts and re-mounts effects in development. With correct cleanup the first request is cancelled and only the second counts. A bug here is a real bug, not a StrictMode quirk.
- Libraries remove this whole class of bugs: React Query and SWR key results by query and ignore stale ones. React 19 `use(promise)` with Suspense also prefers the latest promise.
- **Debouncing** reduces how many requests you send, but does not prevent out-of-order responses.

```jsx
useEffect(() => {
  const controller = new AbortController();
  let ignore = false;
  fetchData(query, { signal: controller.signal }).then((data) => {
    if (!ignore) setData(data);
  });
  return () => {
    ignore = true;
    controller.abort();
  };
}, [query]);
```

## What to say in the interview
"Responses can come back out of order, so I treat each effect run as a session. The cleanup function sets an ignore flag and aborts the request, so a stale response can never call setState. I also ignore AbortError and handle loading and error states. In real projects I would use React Query or SWR, which handle this for me, and maybe debounce the input to reduce traffic."

## Common mistakes
- Forgetting the cleanup function entirely.
- Using a component-level `useRef` flag shared by all runs, which does not distinguish old from new runs. The flag must be a variable local to the effect.
- Treating `AbortError` as a failure and showing an error message.
- Reading state from the effect closure after an `await` and assuming it is current.
- Thinking `async` effect callbacks are allowed. Effect callbacks cannot be `async`: define an inner async function and call it.

## Common follow-up questions
- How would you add a debounce on top of this?
- How does `fetch` abort work at the network level?
- How do you cancel an `axios` request?
- How does Suspense with `use()` change this problem?
