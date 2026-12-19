# StyleSheet and flexbox layout

Finish `InboxScreen` in `InboxScreen.jsx`. The elements are already there; the **layout is missing**. Write the styles with `StyleSheet.create` so the tests in `InboxScreen.test.jsx` (given) pass. They run on `react-native-web` and read the computed style of each element.

| Element (testID) | Required style |
|---|---|
| `screen` | fills the available space: `flex: 1`, light grey background `#f3f4f6` |
| `header` | children **in a row**, pushed to both ends (`space-between`), vertically centred (`center`) |
| `badge` | always `paddingHorizontal: 8` and a red background `#ef4444` **only when `unread > 0`**, grey `#9ca3af` otherwise (use a **style array**) |
| `tab` (three of them) | each one `flex: 1` so the tabs share the width equally |
| any `View` with no `flexDirection` | stays a **column** (the React Native default) |

## What is different from the web

| Web CSS | React Native |
|---|---|
| default `flex-direction: row` | default `flexDirection: "column"` |
| `display: flex` needed | every `View` is already flex |
| `padding: 8px 16px` | `paddingVertical: 8, paddingHorizontal: 16` (no units, no shorthand strings) |
| `class="a b"` | `style={[styles.a, styles.b]}` (array, later wins) |
| `flex: 1` is `1 1 0%` in CSS | `flex: 1` = grow to fill; one number only |

## Syntax you need

```jsx
import { StyleSheet, View, Text } from "react-native";

<View style={styles.row}>
  <Text>left</Text>
  <Text>right</Text>
</View>;

<View style={[styles.box, isActive && styles.boxActive]} />;

const styles = StyleSheet.create({
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  box: { flex: 1, padding: 8 },
  boxActive: { backgroundColor: "#ef4444" },
});
```

In Expo you reload with a save (Fast Refresh) while Expo Go is running, so layout tweaking is quick.

## How it is checked

- the screen has `flex: 1` and the grey background
- the header is a row, `space-between`, `center`
- the badge is grey with 0 unread and red with unread, and keeps its padding in both cases (array merge)
- all three tabs have `flex: 1`
- the `tabs-wrapper` View, which has no `flexDirection`, stays a column
