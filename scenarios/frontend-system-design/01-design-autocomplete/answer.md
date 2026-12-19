# Design autocomplete

**An autocomplete is a small input component backed by a fast, cacheable suggestions API, where the hard parts are request control (debounce, cancel, stale responses), keyboard and screen reader behaviour, and cheap rendering.** The UI is simple; the engineering is in making it feel instant without flooding the backend.

## Analogy
A **helpful shop assistant** who listens while you speak. They do not run to the stockroom after every syllable (debounce), they stop fetching what you no longer want (cancel), and they remember what they already fetched for the last customer (cache).

## Clarifying questions
- Suggestion types: only queries, or also products with images and categories? (Assume text plus a type icon.)
- Personalised or the same for everyone? (Assume global ranking plus the user's recent searches stored on the client.)
- Languages and IME input (Chinese, Japanese)? Yes, so composition events matter.
- Scale and latency budget: 50M searches a day, p95 under 100 ms server side.

## Architecture

```mermaid
flowchart LR
  U[User types] --> I[Input component]
  I --> D[Debounce 150 ms]
  D --> C{In client cache?}
  C -->|Hit| R[Render list]
  C -->|Miss| F[fetch with AbortController]
  F --> CDN[CDN edge cache]
  CDN --> API[Suggest service]
  API --> CDN
  CDN --> F
  F --> S[Store in cache]
  S --> R
```

**Component tree**

```
<Autocomplete>              owns: query, isOpen, activeIndex, status
  <SearchInput />           role=combobox, controlled value
  <SuggestionList />        role=listbox, only mounted when open
    <SuggestionItem />      role=option, id for aria-activedescendant
  <LiveRegion />            visually hidden "8 results available"
```

State lives in one reducer in `<Autocomplete>`: `query`, `suggestions`, `status` (`idle | loading | success | error`), `activeIndex`, `isOpen`. A custom hook `useSuggestions(query)` hides debounce, caching and abort, so the component only renders.

## Data flow and race conditions

1. Keystroke updates `query` immediately, so the input never lags.
2. A debounced copy of `query` (150 ms) triggers the fetch.
3. Before fetching, check an in-memory `Map<normalisedQuery, results>`. Normalise with trim and lower case.
4. On a miss, abort the previous request (`AbortController`) and start a new one.
5. When a response arrives, ignore it if its query is no longer the current one (abort usually handles this, a request id check is the safety net).
6. Store the result in the cache (LRU, around 100 entries, with a short TTL such as 5 minutes).

```js
function useSuggestions(query) {
  const [state, setState] = useState({ status: "idle", items: [] });
  const cache = useRef(new Map());

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return setState({ status: "idle", items: [] });
    if (cache.current.has(q)) {
      return setState({ status: "success", items: cache.current.get(q) });
    }
    const ctrl = new AbortController();
    const id = setTimeout(async () => {
      setState((s) => ({ ...s, status: "loading" }));
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(q)}&limit=8`, {
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        cache.current.set(q, data.items);
        setState({ status: "success", items: data.items });
      } catch (e) {
        if (e.name !== "AbortError") setState({ status: "error", items: [] });
      }
    }, 150); // debounce lives in the effect: cleanup cancels both timer and request
    return () => { clearTimeout(id); ctrl.abort(); };
  }, [query]);

  return state;
}
```

The effect cleanup is the whole trick: every new keystroke clears the pending timer and aborts the in-flight request, so a stale response can never overwrite a newer one.

## API shape

```
GET /api/suggest?q=iph&limit=8&types=query,product
200 OK
Cache-Control: public, max-age=300, stale-while-revalidate=60
{
  "q": "iph",
  "items": [
    { "id": "q_91", "type": "query",   "text": "iphone 15",        "highlight": [[0, 3]] },
    { "id": "p_42", "type": "product", "text": "iPhone 15 case",   "highlight": [[0, 3]], "url": "/p/42" }
  ]
}
```

- Return a plain GET so the **CDN and browser cache** it. Normalise the key (lower case, collapsed spaces) so `IPH` and `iph` share an entry.
- Server returns highlight ranges, so the client never runs regex on untrusted text (and avoids `dangerouslySetInnerHTML`).
- Limit is small; payload for 8 items is well under 1 KB.
- Personalised items (recent searches) stay on the client in `localStorage` and are merged in, so the shared response stays cacheable.
- Backend side (for context): a prefix index (trie or edge n-gram index) with popularity scores, rebuilt periodically.

## Keyboard and accessibility (ARIA combobox pattern)

| Element | Attributes |
|---|---|
| input | `role="combobox"`, `aria-expanded`, `aria-controls="listbox-id"`, `aria-autocomplete="list"`, `aria-activedescendant="option-id"` |
| list | `role="listbox"`, `id="listbox-id"` |
| item | `role="option"`, unique `id`, `aria-selected` on the active item |
| live region | `aria-live="polite"`: "8 suggestions available, use up and down arrows" |

- DOM focus **stays in the input**; the highlight moves virtually through `aria-activedescendant`. This keeps typing working while arrowing.
- Arrow keys wrap around; `Home` and `End` should move the caret (do not hijack them). Escape closes, then a second Escape clears.
- `preventDefault` on ArrowUp so the caret does not jump to the start.
- Ignore Enter during IME composition (`event.isComposing`) and delay fetching until `compositionend`.
- Use `onMouseDown` (not `onClick`) on items so the input blur does not close the popup before the click lands.

## Performance

- **Debounce 100 to 200 ms**; a leading-edge fetch for the first character pair is possible if the API is fast.
- **Cancel** in-flight requests; saves bandwidth and avoids stale UI.
- **Cache** per query in memory, plus HTTP cache and CDN. Prefix reuse: if `iph` returned fewer than the limit, `ipho` can be filtered locally with no request.
- **Prefetch** popular suggestions for the empty focused state and warm the connection (`preconnect`) on focus.
- Render at most 8 rows, so no virtualisation needed. Memoise `SuggestionItem` and keep `activeIndex` changes from re-rendering the input.
- Load the component lazily if it is below the fold; keep it small and dependency free.

## Trade-offs

| Decision | Option A | Option B | Choice |
|---|---|---|---|
| Debounce vs throttle | Debounce waits for a pause, fewer calls | Throttle gives steady updates | Debounce, cheaper |
| Client filtering | Fetch once for a short prefix and filter locally, instant | Always ask server, always fresh | Hybrid: server for 2 to 3 chars, then local |
| Personalised results | Server side, better ranking | Client merge, keeps CDN cacheable | Client merge |
| Highlight | Client regex | Server ranges | Server ranges |
| Library vs custom | Downshift, react-aria, Headless UI: accessibility solved | Custom: smaller, full control | Use a headless library in product code |

## Key points
- Separate input state (instant) from fetch state (debounced).
- Abort plus stale-check protects against out-of-order responses.
- Cache at three levels: memory, browser HTTP cache, CDN.
- Follow the ARIA combobox pattern; keep focus in the input.
- Handle empty, loading, error, no-results and IME composition.

## What to say in the interview
"I would split it into an input, a listbox and a live region, with a single reducer owning query, suggestions, status and the active index. Keystrokes update the input immediately, and a debounced copy drives a `useSuggestions` hook that checks an LRU cache, aborts the previous request and ignores stale responses. The API is a cacheable GET with normalised keys, so the CDN absorbs most traffic. For accessibility I use the combobox pattern with `aria-activedescendant`, keeping focus in the input. The main trade-off is freshness versus request volume, which I handle with a short TTL and stale-while-revalidate."

## Common mistakes
- Firing a request on every keystroke with no debounce or cancel.
- Showing results for an older query after newer ones (no stale check).
- Moving DOM focus into the list, which breaks typing.
- Using `onClick` on options, so blur closes the list first.
- Injecting highlighted HTML with `dangerouslySetInnerHTML` (XSS).
- Ignoring IME composition, so Enter selects mid-composition.
- Caching without normalising the key or without a size limit.

## Common follow-up questions
- How would you add multi-select chips and remove with Backspace?
- How would you handle a very slow network (show cached results, optimistic local filter)?
- How would you rank by personal history without leaking private data to the CDN?
- How would you test the race between two in-flight requests (fake timers and a controllable fetch mock)?
- How would you extend it to search across several sources with grouped sections?
