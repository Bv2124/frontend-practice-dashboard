# useMemo for an expensive calculation

**`useMemo(fn, deps)` caches the result of `fn` and only recomputes it when one of the dependencies changes.** It stops expensive work from repeating on renders where its inputs did not change.

## Analogy
A chef who has already cooked the sauce for table 5 keeps it warm. When a new drink order arrives (an unrelated state change), the sauce is not cooked again. Only a change of recipe (a dependency) triggers a new batch.

## Key points
- Every render re-runs the whole component body. Any slow code in it runs again.
- `useMemo` stores `[deps, value]` from the last render and compares deps with `Object.is`.
- The callback must be **pure** and the dependency array complete (all props and state it reads).
- Good uses: heavy loops/sorting/filtering of large lists, creating a stable object or array passed to a memoized child or an effect dependency.
- It has a cost (memory plus the comparison). For cheap work it is slower than recomputing.
- It is a performance hint, not a semantic guarantee; React may recompute.
- First look for bigger wins: move the work out of render, paginate, virtualise, or debounce.

## What to say in the interview
"The calculation is on the render path, so any state change reruns it, even the theme toggle. I wrap it in `useMemo` with `limit` as the dependency, so it only reruns when its input changes. I would measure first with the Profiler, because `useMemo` adds overhead and only pays off for genuinely expensive work or to keep a reference stable."

## Common mistakes
- Memoizing trivial work.
- Missing dependencies, so the result is stale.
- Calling the function outside `useMemo` and memoizing only the variable.
- Relying on `useMemo` for correctness (for example to run something only once).

## Common follow-up questions
- When would you use `useMemo` to stabilise a reference instead of save CPU?
- How does `useMemo` differ from `useCallback`?
- What would you do if the calculation took 2 seconds even once? (worker, chunking, server)
