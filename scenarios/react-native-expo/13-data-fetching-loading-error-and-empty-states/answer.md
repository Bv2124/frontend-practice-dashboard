# Data fetching: loading, error and empty states

**A screen that loads data is a small state machine: `loading`, `error`, `empty` or `success`, and each one needs its own UI.** In React Native you fetch in `useEffect`, show an `ActivityIndicator` while waiting, a message plus a Retry `Pressable` on failure, and a `FlatList` for the rows.

## Analogy
Ordering at a restaurant counter. While the kitchen cooks you hold a **buzzer** (spinner). If the kitchen says "we ran out" you see an error and can **order again** (Retry). If the menu section is empty the board says "nothing today" (empty state). A cancelled order must not drop a tray in front of the next customer (the cancel flag).

## Key points
- Model the screen with ONE `status` value (`"loading" | "error" | "success"`) plus the data. Impossible states (loading AND error) cannot exist.
- `useEffect` starts the request. The dependency array (`[topic, attempt]`) says when to fetch again.
- Retry = bump a counter that is in the dependency array. No special "refetch" function needed.
- Cleanup (`cancelled = true`) stops `setState` after unmount and drops stale responses when the input changed (a race condition).
- Empty is not an error: `[]` needs its own message, otherwise the user sees a blank screen.
- RN specifics: `ActivityIndicator` is the spinner, `FlatList` virtualises long lists (give it `keyExtractor`), `Pressable` replaces `<button>`, text must live in `<Text>`.
- In real Expo apps most teams use **TanStack Query** (`useQuery`) which gives loading/error/refetch/cache for free. Pull to refresh is the `refreshing` + `onRefresh` props on `FlatList`.

## What to say in the interview
"I treat fetching as four states: loading, error, empty and data. I keep a single status in state, start the request in `useEffect`, and guard it with a cancelled flag in the cleanup so a late response can't set state after unmount or overwrite a newer request. Retry just bumps a counter in the dependency array. For rows I use `FlatList` with a stable `keyExtractor`. In production I would use TanStack Query so I don't hand write caching and retries."

## Common mistakes
- Only handling the happy path: no spinner, no error, no empty text.
- Three booleans (`loading`, `error`, `empty`) that can disagree.
- No cleanup: `setState` after unmount, or an old response overwriting the new one.
- Forgetting to reset to `loading` when retrying or when the input changes (the old error stays on screen).
- Using `ScrollView` + `map` for long lists (renders everything), or missing `keyExtractor`.
- Putting plain strings outside `<Text>` (a crash on a real device).

## Syntax cheat sheet
```jsx
const [status, setStatus] = useState("loading");
const [items, setItems] = useState([]);
const [attempt, setAttempt] = useState(0);

useEffect(() => {
  let cancelled = false;
  setStatus("loading");
  fetchArticles(topic)
    .then((rows) => { if (!cancelled) { setItems(rows); setStatus("success"); } })
    .catch(() => { if (!cancelled) setStatus("error"); });
  return () => { cancelled = true; };
}, [topic, attempt]);

if (status === "loading") return <ActivityIndicator testID="loading" />;
if (status === "error") return <Pressable onPress={() => setAttempt((a) => a + 1)}><Text>Retry</Text></Pressable>;
if (items.length === 0) return <Text>No articles found</Text>;
return <FlatList data={items} keyExtractor={(a) => String(a.id)} renderItem={...} />;
```
Why: each `return` is one state of the screen, and the effect only wires the data in.

## Common follow-up questions
- How do you cancel the actual request? (`AbortController` passed to `fetch`, abort in the cleanup)
- Why does the effect run twice in development? (StrictMode; the cancel flag makes it safe)
- What does TanStack Query add? (cache, dedupe, background refetch, retry, `isPending`/`isError`)
- How do you add pull to refresh and infinite scroll? (`refreshing`/`onRefresh`, `onEndReached`)
