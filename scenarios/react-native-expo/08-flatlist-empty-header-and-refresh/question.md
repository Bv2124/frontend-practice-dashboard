# FlatList: empty state, header and pull to refresh

`NotesFeed` in `NotesFeed.jsx` already renders notes in a `FlatList`. Add a **header**, an **empty state** and **pull to refresh**. The tests in `NotesFeed.test.jsx` are given.

The component takes a prop `loadNotes` (an async function that resolves to an array of `{ id, text }`). It starts with **no notes**. A real app would call `fetch`; here a fake with a delay is the default, and the tests inject their own.

| Requirement | Detail |
|---|---|
| header | `ListHeaderComponent`: text `Notes (N)` where N is the number of notes. Shown even when the list is empty (`Notes (0)`) |
| empty state | `ListEmptyComponent`: text `No notes yet` while the list is empty |
| pull to refresh | `refreshing` and `onRefresh` on the `FlatList`, both driven by one `handleRefresh` |
| Reload button | a `Pressable` named `Reload` that calls the **same** `handleRefresh` (on the web the pull gesture is a stub, so the button is how we test it) |
| while loading | an `ActivityIndicator` with `testID="refreshing-indicator"` is visible, and gone afterwards |
| no double load | pressing Reload while a load is running does nothing |

## Syntax you need

```jsx
<FlatList
  data={notes}
  renderItem={({ item }) => <Text>{item.text}</Text>}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={<Text>Notes ({notes.length})</Text>}
  ListEmptyComponent={<Text>No notes yet</Text>}
  refreshing={refreshing}          // you own this boolean
  onRefresh={handleRefresh}        // called when the user pulls down
/>
```

```jsx
async function handleRefresh() {
  setRefreshing(true);
  try { setNotes(await loadNotes()); }
  finally { setRefreshing(false); }   // always stop the spinner
}
```

**Expo:** on a device or in Expo Go, `FlatList` wraps a native `RefreshControl` for you when you pass `refreshing` and `onRefresh`. You do not install anything. In the web test runner the control is a stub, which is why this scenario adds a visible Reload button that calls the same handler.

## How it is checked

- `Notes (0)` header and `No notes yet` are visible at start
- pressing `Reload` shows the indicator while the promise is pending
- after it resolves the notes are listed, the header says `Notes (2)`, the empty text and the indicator are gone
- `loadNotes` is called once even if Reload is pressed twice quickly
