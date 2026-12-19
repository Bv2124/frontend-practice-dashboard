# Responsive layout with useWindowDimensions

**`useWindowDimensions()` is a hook that returns the current `{ width, height, scale, fontScale }` of the window and re-renders your component when it changes.** Compute your layout from it (a breakpoint, a column count) instead of storing it in state.

## Analogy
`Dimensions.get("window")` is a **photograph of the room**: accurate the moment it was taken, but if somebody moves the walls (rotation) the photo is wrong. `useWindowDimensions` is a **live camera feed**: React re-renders you every time the picture changes.

## Key points
- Hook: only inside function components. Outside components use `Dimensions.get("window")` and `Dimensions.addEventListener("change", handler)` (returns a subscription with `.remove()`).
- The width is in density independent pixels (dp), not device pixels. `PixelRatio.get()` converts.
- Derive values: `const columns = width >= 600 ? 2 : 1;`. No `useEffect` + `useState` mirror (extra render, stale frame).
- `window` vs `screen`: on Android `window` excludes the status and navigation bar area. Use `window` for layout.
- Often you need no width at all: `flex`, `flexWrap`, percentages and `aspectRatio` adapt for free. Reach for the hook when the structure changes (1 column vs 2, bottom tabs vs a side drawer).
- `FlatList numColumns`: changing it at runtime requires a different `key` on the list (`key={columns}`), otherwise React Native throws "Changing numColumns on the fly is not supported".
- Foldables, split screen and iPad multitasking resize the window without rotating: width based rules beat orientation checks.
- Expo Go and Expo web use the same hook. In the vitest + jsdom runner the width is 0, so tests mock it with `vi.mock("react-native", ...)`.

## What to say in the interview
"I use `useWindowDimensions` in components because it subscribes to changes, so rotation, split screen and web resizing just work. I derive the column count from the width with a named breakpoint constant, no extra state. `Dimensions.get` is only a snapshot, fine for a one off read in a utility, but it goes stale. Where possible I prefer flex and percentage layouts and only switch structure at a breakpoint."

## Common mistakes
- `const { width } = Dimensions.get("window")` at module level, then wondering why rotating the phone changes nothing.
- Mirroring the width into `useState` with an effect.
- Mixing up `window` and `screen` on Android.
- Hard coding device widths (375, 414) instead of breakpoints.
- Changing `FlatList numColumns` without changing its `key`.
- Forgetting to `.remove()` a `Dimensions.addEventListener` subscription.

## Syntax cheat sheet
```jsx
const BREAKPOINT = 600;
function ProductGrid() {
  const { width } = useWindowDimensions();
  const columns = width >= BREAKPOINT ? 2 : 1;
  const cardWidth = columns === 1 ? "100%" : "50%";
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
      {products.map((p) => <View key={p.id} style={{ width: cardWidth }}><Text>{p.name}</Text></View>)}
    </View>
  );
}
// test: vi.mock("react-native", async (orig) => ({ ...(await orig()), useWindowDimensions: () => ({ width: 320, height: 640 }) }))
```
Why: the hook is the subscription, the rest is plain derived data.

## Common follow-up questions
- How do you handle safe areas and notches (react-native-safe-area-context) with this?
- How would you listen to orientation changes only (expo-screen-orientation) and when would you need it?
- When is `flex` enough and no hook is needed?
- How do you test a component that depends on `useWindowDimensions`?
