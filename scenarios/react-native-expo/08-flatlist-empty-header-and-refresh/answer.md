# FlatList: empty state, header and pull to refresh

**A `FlatList` already has slots for the parts around the rows: `ListHeaderComponent`, `ListEmptyComponent`, `ListFooterComponent`, and a pull to refresh made of `refreshing` + `onRefresh`.** Use them instead of wrapping the list in extra views.

## Analogy
Pull to refresh is a **waiter with a "ring for service" bell**. You ring (pull down), the waiter starts and tells you "I am on it" (`refreshing = true`). Only YOU, the app, tell the bell the job is finished (`refreshing = false`). If you never do, the spinner shows forever.

## Key points
- `ListHeaderComponent` always renders (even with empty data), so a title or search bar lives there and scrolls with the rows.
- `ListEmptyComponent` renders only when `data` is empty. Separate the cases "never loaded", "loading" and "loaded but empty" so you do not flash "No notes yet" during the first load.
- `refreshing` is **controlled**: React Native never flips it for you. Set `true` before the request and `false` in `finally`.
- `onRefresh` is only called by the user gesture. Reuse the same function for a Reload button, a retry after an error and a first load.
- Guard re-entry (`if (refreshing) return`) so two quick pulls or taps do not start two requests.
- In the vitest runner `RefreshControl` is a stub on web, so the test drives the handler through a Reload button. In a real app you can leave the button out.
- Expo Go shows the native iOS and Android spinners with no extra package; in a real app load and cache the data with TanStack Query (`refetch`, `isRefetching`).

## What to say in the interview
"I pass `refreshing` and `onRefresh` to the FlatList. `onRefresh` sets my own `refreshing` flag, awaits the request and clears the flag in `finally` so errors never leave a stuck spinner. The header and empty state are props too: `ListHeaderComponent` always shows, `ListEmptyComponent` only when the data is empty. I make sure the empty message is not shown while the first load is still running, and I ignore a second pull while one is in flight."

## Common mistakes
- Forgetting to set `refreshing` back to `false`, or doing it only in the success path.
- `ListEmptyComponent` flashing "No items" before the first response arrives.
- Wrapping the FlatList in a `ScrollView` to add a header (loses virtualisation and pull to refresh).
- `onRefresh={handleRefresh()}`: calls it during render. Pass the function itself.
- Starting a new request on each pull without cancelling or ignoring the previous one.

## Syntax cheat sheet
```jsx
const [notes, setNotes] = useState([]);
const [refreshing, setRefreshing] = useState(false);

async function handleRefresh() {
  if (refreshing) return;
  setRefreshing(true);
  try { setNotes(await loadNotes()); } finally { setRefreshing(false); }
}

<FlatList
  data={notes}
  renderItem={({ item }) => <Text>{item.text}</Text>}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={<Text>Notes ({notes.length})</Text>}
  ListEmptyComponent={<Text>No notes yet</Text>}
  refreshing={refreshing}
  onRefresh={handleRefresh}
/>
```
Why: one handler, one boolean, every state of the screen is a prop.

## Common follow-up questions
- How do you tell "loading", "error" and "empty" apart on the same screen?
- How would you add "load more" at the end (`onEndReached`, `onEndReachedThreshold`) without clashing with refresh?
- What does `progressViewOffset` do and when do you need it?
- How would you do this with TanStack Query?
