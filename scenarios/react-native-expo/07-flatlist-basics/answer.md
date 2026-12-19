# FlatList basics (data, renderItem, keyExtractor, separators)

**`FlatList` is React Native's virtualised list: you give it `data` and a `renderItem`, and it mounts only the rows that are near the screen.** `ScrollView` + `map` mounts everything at once, which is fine for 10 rows and a problem for 1,000.

## Analogy
A `ScrollView` is a **printed 500 page book spread across the floor**: every page is on the floor, you just look at part of it. A `FlatList` is a **book with a bookmark**: only the pages you are reading (and a few around them) are out on the table, the rest stay on the shelf.

## Key points
- `data` is a plain array. `renderItem({ item, index })` returns one row (note the object argument, not `(item, index)`).
- `keyExtractor={(item) => String(item.uid)}` must return a unique **string**. Default order: `item.key`, then `item.id`, then the index.
- `ItemSeparatorComponent` is a **component**, not an element, and renders only **between** rows. `ListHeaderComponent` / `ListFooterComponent` are the edges.
- Virtualisation knobs: `initialNumToRender`, `windowSize`, `maxToRenderPerBatch`, `getItemLayout` (fixed row height: skips measuring).
- Row components should be small and pure; wrap in `React.memo` when the parent re-renders often. Move `renderItem` out of the render body, or wrap it in `useCallback`.
- Never nest a vertical `FlatList` inside a vertical `ScrollView`: it loses virtualisation and RN warns about it.
- Same on Expo: `FlatList` comes from `react-native`, so it works in Expo Go without any extra package.

## What to say in the interview
"I use FlatList for anything longer than a screen. It virtualises, so memory and first render stay flat as the list grows. I pass `data`, a `renderItem` that destructures `{ item }`, and a `keyExtractor` that returns a stable id from the data, never the index when the list can be reordered or filtered, because the key decides which row keeps its state. For fixed height rows I add `getItemLayout` so it skips measuring."

## Common mistakes
- `renderItem={(item) => ...}`: the argument is `{ item }`, so `item.title` is `undefined`.
- Index as the key on a list that reorders: a row's local state (a toggle, an input) sticks to the position instead of the item.
- `ItemSeparatorComponent={<View />}`: it expects a component (`Separator` or `() => <View />`), not an element.
- Wrapping a FlatList in a ScrollView just to add a header: use `ListHeaderComponent`.
- Putting an inline arrow `renderItem` and a heavy row without `memo`: every parent render re-renders every visible row.

## Syntax cheat sheet
```jsx
<FlatList
  data={tasks}
  renderItem={({ item }) => <TaskRow title={item.title} />}
  keyExtractor={(item) => item.uid}
  ItemSeparatorComponent={Separator}
  initialNumToRender={8}
/>
```
Why: this is the minimum for a correct, fast list. Everything else (header, empty state, refresh) is another prop on the same component.

## Common follow-up questions
- When would you choose `FlashList` (Shopify) over FlatList?
- What does `getItemLayout` buy you, and when can you not use it?
- How do you stop rows re-rendering when only one item changed?
- How would you add pull to refresh and an empty state? (next scenario)
