# Debounced search with stale-response protection

**Debounce waits until the user stops typing before it calls the API; a cancel flag throws away any answer that belongs to an older query.** Together they stop wasted requests and the classic race where a slow old response overwrites a newer one.

## Analogy
Debounce is a **lift door that keeps re-opening** while people step in: it only closes (fires) once nobody has stepped in for 300 ms. The stale protection is **ignoring a postcard** that arrives for a question you already asked a better version of: you only read the answer to your latest question.

## Key points
- Debounce in `useEffect`: `setTimeout` to fire, `clearTimeout` in the cleanup. The cleanup runs before the next effect, so each keystroke cancels the previous timer.
- Responses can arrive **out of order** (network latency varies). Only the latest query may update state.
- Two ways to ignore stale data: a `cancelled` flag per effect run (used here) or a request id in a ref (`const id = ++latest.current; ... if (id !== latest.current) return;`).
- Better still, cancel the request itself with `AbortController` (`fetch(url, { signal })`). The flag is the fallback when the API cannot be aborted.
- `FlatList` is the right list for results; give it `keyExtractor` and an `ListEmptyComponent`/state text. Add `keyboardShouldPersistTaps="handled"` so tapping a row does not first dismiss the keyboard.
- In `TextInput` use `onChangeText` (gives the string) and `autoCorrect={false}`, `returnKeyType="search"`.
- With fake timers (`vi.useFakeTimers()`), advance with `await act(async () => { await vi.advanceTimersByTimeAsync(300); })` so promises and timers both run. Always `vi.useRealTimers()` in `afterEach`.
- Libraries: **TanStack Query** (`useQuery({ queryKey: ["fruit", debouncedQuery] })`) handles caching, cancellation and stale responses for you; use `useDeferredValue` or a `useDebounce` hook for the debounced value. On a device, `expo-network` or NetInfo can add an offline state.

## What to say in the interview
"I debounce inside a `useEffect` keyed on the query: a `setTimeout` of 300 ms and a cleanup that clears it. In the same effect I keep a `cancelled` flag that the cleanup flips, so when a slower earlier request resolves after a newer one it sees the flag and is ignored. I show idle, loading and no-results states explicitly, and in a bigger app I would use `AbortController` or TanStack Query."

## Common mistakes
- Calling the API on every keystroke (no debounce).
- Debouncing but not guarding responses: a slow `ap` answer overwrites `apple`.
- A single shared `cancelled` variable outside the effect (it must belong to each effect run).
- Forgetting `clearTimeout` in the cleanup (many timers fire).
- Not handling the empty query: calls the API with `""`.
- `setState` after unmount (the cancel flag fixes this too).
- Forgetting to reset `loading` when the answer is for the current query.

## Syntax cheat sheet
```jsx
useEffect(() => {
  let cancelled = false;
  const timer = setTimeout(async () => {
    const data = await searchApi(q);
    if (!cancelled) setResults(data);
  }, 300);
  return () => { cancelled = true; clearTimeout(timer); };
}, [q]);

// request id version
const latest = useRef(0);
const id = ++latest.current;
const data = await searchApi(q);
if (id !== latest.current) return;

// abort version
const controller = new AbortController();
fetch(url, { signal: controller.signal });
return () => controller.abort();

// testing with fake timers
vi.useFakeTimers();
await act(async () => { await vi.advanceTimersByTimeAsync(300); });
```

## Common follow-up questions
- Debounce vs throttle: which one for a search box, which one for a scroll handler?
- How does AbortController differ from the cancel flag?
- What changes if the user can also pick a filter (two inputs feeding the same request)?
- How would you cache results so that going back to a previous query is instant?
