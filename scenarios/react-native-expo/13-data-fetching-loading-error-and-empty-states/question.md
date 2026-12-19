# Data fetching: loading, error and empty states

Finish `Articles.jsx`. It loads a list of articles for a `topic` from a fake API (`api.js`) and must show the **four states** every real screen has: loading, error (with Retry), empty and data. The tests in `Articles.test.jsx` are given and mock `./api`.

| State | What the screen shows |
|---|---|
| loading | an `ActivityIndicator` (`testID="loading"`), nothing else |
| error | the text `Something went wrong` and a `Retry` button (`Pressable`, `accessibilityRole="button"`) |
| empty (API returned `[]`) | the text `No articles found` |
| data | a `FlatList` with one row per article title |
| Retry pressed | goes back to loading and fetches again |
| `topic` prop changes / unmount | a late response from the old request must be ignored |

`fetchArticles(topic)` returns a Promise of `[{ id, title }]`, or rejects.

## Syntax you need (React Native)

```jsx
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

useEffect(() => {
  let cancelled = false;                       // guard against setState after unmount
  fetchArticles(topic)
    .then((rows) => { if (!cancelled) setItems(rows); })
    .catch(() => { if (!cancelled) setStatus("error"); });
  return () => { cancelled = true; };          // cleanup
}, [topic, attempt]);

<FlatList data={items} keyExtractor={(a) => String(a.id)} renderItem={({ item }) => <Text>{item.title}</Text>} />
<Pressable accessibilityRole="button" onPress={retry}><Text>Retry</Text></Pressable>
```

React Native specifics: there is no `<div>`, `<ul>` or `<button>`. Use `View`, `FlatList` (virtualised list, renders only what is on screen) and `Pressable` (the touchable). All text must be inside `<Text>`. In the app you would call a real `fetch`; here `api.js` fakes it with `setTimeout` so the exercise is deterministic.

## How it is checked

- the spinner shows while the request is pending
- the titles show after it resolves and the spinner is gone
- an empty array shows `No articles found`
- a rejection shows the error text and the Retry button
- pressing Retry fetches again and recovers
- a slow response for an old `topic` never overwrites the newer one
