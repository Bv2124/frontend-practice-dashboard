# Responsive layout with useWindowDimensions

`ProductGrid` in `ProductGrid.jsx` shows four products. It must use **one column on narrow screens and two columns on wide ones**, and react when the window size changes (rotating a phone, a tablet, resizing on web). The tests in `ProductGrid.test.jsx` are given. They mock `useWindowDimensions` (the hook returns width 0 in jsdom).

| Window width | Result |
|---|---|
| `< 600` | label `Columns: 1`, each card `width: 100%` |
| `>= 600` | label `Columns: 2`, each card `width: 50%` |
| any | label `Width: <w>px` shows the width from the hook; all 4 products are rendered |
| width changes | the layout follows after a re-render (no `useState`, no `useEffect`) |

Starter bug: it reads `Dimensions.get("window")` once, so it never reacts.

## Syntax you need

```jsx
import { useWindowDimensions, View } from "react-native";

function Grid() {
  const { width, height } = useWindowDimensions();   // re-renders on size change
  const columns = width >= 600 ? 2 : 1;               // derived value, no state
  return <View style={{ flexDirection: "row", flexWrap: "wrap" }} />;
}
```

```jsx
import { Dimensions } from "react-native";
const { width } = Dimensions.get("window");   // a SNAPSHOT: correct at that moment, never updated
```

| | `Dimensions.get` | `useWindowDimensions` |
|---|---|---|
| updates on rotate / resize | no (you must add a `"change"` listener) | yes, automatically |
| usable outside components | yes | no, it is a hook |
| use it for | one off reads, utilities | layout in components |

**Expo:** the hook is part of `react-native`, same in Expo Go and on Expo web. On Android `window` excludes the system bars and `screen` includes them.

## How it is checked

- width 320: `Columns: 1`, cards are `width: 100%`
- width 800: `Columns: 2`, cards are `width: 50%`
- 599 gives one column, 600 gives two
- after changing the mocked width and re-rendering, the layout switches
- `Width: 320px` mirrors the hook, and all four products are present
