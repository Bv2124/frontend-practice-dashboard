# FlatList basics (data, renderItem, keyExtractor, separators)

`TaskList` shows a short to-do list. Today it uses `tasks.map(...)` inside a `ScrollView`. Replace that with a **`FlatList`** in `TaskList.jsx`. The tests in `TaskList.test.jsx` are given.

| Requirement | Detail |
|---|---|
| render the rows | one `TaskRow` per task, from the `data` prop of `FlatList` |
| `renderItem` | receives `{ item }`, returns `<TaskRow title={item.title} />` |
| `keyExtractor` | returns `item.uid` (the data has no `id` or `key` field) |
| `ItemSeparatorComponent` | a thin `View` with `testID="separator"` between rows (5 rows give 4 separators) |
| Reverse button | `Reverse order` flips the list; each row keeps its own "done" mark |

> Keep lists short while practising (<= 8 items). In the jsdom test runner a `FlatList` only renders its first ~10 rows anyway.

## Syntax you need

```jsx
import { FlatList, Text, View } from "react-native";

<FlatList
  data={people}                                  // plain array
  renderItem={({ item }) => <Text>{item.name}</Text>}   // gets { item, index, separators }
  keyExtractor={(item) => item.uid}              // unique STRING per row
  ItemSeparatorComponent={() => <View style={{ height: 1 }} />}
/>
```

**Why not `map` inside a `ScrollView`?** `ScrollView` mounts every child at once. A `FlatList` is virtualised: it mounts only the rows near the screen and recycles the rest, so a list of 10,000 rows stays fast and light on memory. On the web you would just `map`; on a phone memory and startup time are real limits.

**Expo:** this code runs unchanged in Expo Go. `FlatList` comes from `react-native`, there is nothing extra to install.

## How it is checked

- all five task titles are on screen
- 4 separators sit between the 5 rows
- after `Reverse order` the titles are in the opposite order
- a "done" mark follows its task when the list is reversed (this fails if the key is the index)
