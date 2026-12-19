# FlatList performance: memoised rows

**A FlatList is only fast if its rows do not re-render when nothing about them changed.** The recipe is `React.memo` on the row, stable function props (`useCallback`), stable keys, and `getItemLayout` so the list can skip measuring.

## Analogy
A FlatList is a **conveyor belt at a sushi bar**. Without memo, every time the chef changes anything (the parent re-renders) all plates are thrown away and remade. With memo, a plate is only remade if its own ingredients (props) changed. `getItemLayout` is every plate having the same size, so the belt knows where plate 500 is without measuring plates 1 to 499.

## Key points
- `React.memo(Row)` compares props with `===`. A new inline `onPress={() => ...}` or a new `renderItem` function is a new identity and defeats it.
- `useCallback(fn, deps)` keeps a function stable. State setters (`setSelectedId`) are already stable, so `useCallback((id) => setSelectedId(id), [])` never changes.
- Pass primitives to rows (`selected: boolean`) instead of the whole `selectedId` or the whole list, so only affected rows get new props.
- `keyExtractor` must return a unique, stable string. The index breaks reordering and state.
- `getItemLayout` (fixed row height) lets FlatList compute offsets without measuring: faster `scrollToIndex`, less layout work. Not usable with variable height rows.
- Tuning props: `initialNumToRender` (first batch), `windowSize` (screens of content kept mounted, default 21), `maxToRenderPerBatch`, `updateCellsBatchingPeriod`, `removeClippedSubviews` (detach off-screen native views: less memory, can cause glitches), `extraData` (tell the PureComponent list that something outside `data` changed).
- **@shopify/flash-list** (`FlashList`) recycles row views like native lists and needs `estimatedItemSize`; it is often a drop-in replacement for long or heavy lists. Its rows still benefit from memo and stable callbacks.
- Measure first: React DevTools Profiler (why did this render), Flipper / React Native DevTools, and the in-app Perf Monitor. Do not memoise everything blindly.

## What to say in the interview
"I wrap the row in `React.memo`, give it primitive props, and keep `renderItem` and the press handler stable with `useCallback`. `keyExtractor` and `getItemLayout` are plain functions outside the component, so they never change. I prove it with the Profiler or a render counter: pressing something in the parent must not re-render rows. For huge lists I tune `windowSize` and `removeClippedSubviews`, and consider FlashList."

## Common mistakes
- Inline arrow functions for `renderItem` or `onPress` (new identity each render, memo does nothing).
- Passing the whole `selectedId`, or an object created inline (`style={{...}}`, `item={{...item}}`), to the row.
- Index as key.
- A `useCallback` with the wrong dependencies (stale selection) or no dependencies listed at all.
- Heavy work inside the row body instead of `useMemo` or doing it before the list.
- Forgetting `extraData` when the row depends on state that is not inside `data` and `renderItem` is stable.

## Syntax cheat sheet
```jsx
const Row = memo(({ item, selected, onPress }) => (
  <Pressable onPress={() => onPress(item.id)}>...</Pressable>
));

const renderItem = useCallback(({ item }) => <Row item={item} selected={item.id === selectedId} onPress={handlePress} />, [selectedId, handlePress]);
const keyExtractor = (item) => item.id;                  // module level
const getItemLayout = (_, i) => ({ length: 56, offset: 56 * i, index: i });

<FlatList data={items} extraData={selectedId} renderItem={renderItem} keyExtractor={keyExtractor}
  getItemLayout={getItemLayout} initialNumToRender={10} windowSize={5} removeClippedSubviews />

// FlashList (package: @shopify/flash-list)
<FlashList data={items} renderItem={renderItem} estimatedItemSize={56} />
```

## Common follow-up questions
- Why does memo not help when the parent passes `onPress={() => ...}`?
- How would you profile a janky list on a real device?
- FlatList vs FlashList: what is the difference in how rows are reused?
- How do you handle variable height rows without getItemLayout?
