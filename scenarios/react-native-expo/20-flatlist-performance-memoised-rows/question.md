# FlatList performance: memoised rows

`ProductList` in `ProductList.jsx` shows a `FlatList` of products and a **Re-render parent** button that changes parent state. Right now every row re-renders whenever the parent does. Make the rows cheap.

The component receives a spy prop **`onRender(id)`** that every `Row` calls while rendering. The tests count those calls to prove rows are not re-rendering. The tests in `ProductList.test.jsx` are given.

| Action | Expected |
|---|---|
| first render | one row per product, each row called `onRender` once |
| press `Re-render parent` | the counter text changes (`Parent renders: 1`), but **no** row re-renders (`onRender` is not called again) |
| press a row | `Selected: <id>` is shown, that row has `aria-selected=true`; at most the old and the new selected row re-render |
| list tuning | exports `keyExtractor(item)` (returns the id) and `getItemLayout(data, index)` (fixed `ROW_HEIGHT` of 56) |

## Syntax you need

```jsx
import { memo, useCallback } from "react";
import { FlatList } from "react-native";

const Row = memo(function Row({ item, selected, onPress }) { /* ... */ });

const handlePress = useCallback((id) => setSelectedId(id), []);          // stable function
const renderItem = useCallback(
  ({ item }) => <Row item={item} selected={item.id === selectedId} onPress={handlePress} />,
  [selectedId, handlePress],
);

// outside the component: stable by construction
const keyExtractor = (item) => item.id;
const getItemLayout = (_, index) => ({ length: ROW_HEIGHT, offset: ROW_HEIGHT * index, index });

<FlatList data={items} renderItem={renderItem} keyExtractor={keyExtractor} getItemLayout={getItemLayout} />
```

## How it is checked

- every product title is rendered
- pressing `Re-render parent` does not call `onRender` again (this fails without `memo` + stable callbacks)
- selecting a row re-renders at most two rows, never the whole list
- `keyExtractor` and `getItemLayout` return the right values
- a row has the fixed height `56`
