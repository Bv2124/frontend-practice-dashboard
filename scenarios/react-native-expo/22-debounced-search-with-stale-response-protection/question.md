# Debounced search with stale-response protection

Finish `FruitSearch` in `FruitSearch.jsx`: a `TextInput` and a `FlatList` of results. The data comes from an injected async function `searchApi(query)` that resolves to an array of strings, **with variable latency** (a short query can be slow, a long one fast). The tests in `FruitSearch.test.jsx` are given and use fake timers.

| Situation | Expected |
|---|---|
| input empty | hint text `Type to search fruit`, no API call |
| user types `a`, `ap`, `app` quickly | **one** call `searchApi("app")`, made 300 ms after the last keystroke, not before |
| request in flight | `Searching...` is shown |
| response has items | one row per item |
| response is `[]` | `No results for "zzz"` |
| an older slow response arrives after a newer one | it is **ignored**: the screen keeps the newest results |
| input cleared | back to the hint, results gone |

## Syntax you need

```jsx
useEffect(() => {
  const q = query.trim();
  if (!q) { setStatus("idle"); setResults([]); return; }

  let cancelled = false;                       // belongs to THIS effect run (this query)
  const timer = setTimeout(async () => {       // debounce: runs 300 ms after the last change
    setStatus("loading");
    const data = await searchApi(q);
    if (cancelled) return;                     // stale answer: a newer query started since
    setResults(data);
    setStatus("done");
  }, 300);

  return () => { cancelled = true; clearTimeout(timer); };   // runs before the next effect
}, [query, searchApi]);
```

## How it is checked

- no API call before 300 ms, exactly one call with the last text after typing three letters
- loading text while the promise is pending, then rows
- empty array shows the no-results text with the query
- a slow response for `ap` (arrives last) must not overwrite the fast response for `apple`
- clearing the input resets the screen and calls the API no more
