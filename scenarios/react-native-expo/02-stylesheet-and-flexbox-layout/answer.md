# StyleSheet and flexbox layout

**React Native lays out everything with flexbox, and the default direction is column.** You write styles as camelCase objects with `StyleSheet.create`, combine them with an array, and size things with numbers (no units).

## Analogy
A `View` is a **shelf**. By default it stacks items **top to bottom** (column). `flexDirection: "row"` turns the shelf sideways. `justifyContent` decides how items are spread **along** the shelf, `alignItems` how they sit **across** it, and `flex: 1` is "this box grows to use all the empty room".

## Key points
- Every `View` is `display: flex` with `flexDirection: "column"`. That is the biggest difference from web CSS.
- `justifyContent` = main axis, `alignItems` = cross axis. They swap physical meaning when you change `flexDirection`.
- `flex: 1` = share the free space. Two siblings with `flex: 1` and `flex: 2` get one third and two thirds.
- Numbers are density independent pixels. No `px`, `rem`, `%` units except `"50%"` strings for some props.
- `StyleSheet.create({...})` groups styles, validates keys in dev and gives you autocomplete. Inline objects work too but create a new object each render.
- `style` accepts arrays, nested arrays, `false`, `null` and `undefined`. Later entries override earlier ones.
- No cascade: a style on a `View` is not inherited by its children (except nested `Text`).
- `gap`, `rowGap`, `columnGap` are supported in modern RN and Expo.
- Expo: save the file and Fast Refresh updates the app in **Expo Go** immediately.

## What to say in the interview
"React Native uses flexbox for all layout and the default `flexDirection` is column, unlike the web. I use `StyleSheet.create` for styles, put `flex: 1` on the screen container so it fills the device, use `justifyContent` for the main axis and `alignItems` for the cross axis, and merge conditional styles with an array like `[styles.badge, alert && styles.badgeAlert]`. There is no CSS file and no cascade, so each component carries its own styles."

## Common mistakes
- Expecting `row` as the default direction.
- Forgetting `flex: 1` on the root, so the screen collapses to its content height.
- Writing `padding: "8px 16px"`, `fontSize: "16px"` or kebab-case keys (`background-color`).
- Mixing up `justifyContent` and `alignItems` after switching to `row`.
- Spreading `{...a, ...b}` everywhere instead of `[a, b]` (works but creates objects on every render).
- Putting text style on a `View` and expecting it to reach the `Text`.

## Syntax cheat sheet
```jsx
<View style={styles.screen}>                              // flex: 1 fills the phone
  <View style={styles.header}>...</View>                  // flexDirection: "row", justifyContent: "space-between"
  <View style={[styles.badge, alert && styles.alert]} />  // array merge, later wins
</View>
const styles = StyleSheet.create({ screen: { flex: 1 }, header: { flexDirection: "row" } });
```
Why: the array form lets one base style plus optional modifiers replace CSS class lists.

## Common follow-up questions
- How would you build a responsive layout (`useWindowDimensions`, percentages, `flexWrap`)?
- What do `flexGrow`, `flexShrink` and `flexBasis` do separately?
- What is `position: "absolute"` relative to in React Native?
- Why is `StyleSheet.create` still recommended even though it only returns the object in newer versions?
