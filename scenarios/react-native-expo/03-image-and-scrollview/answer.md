# Image and ScrollView

**`Image` draws a picture from `source={{ uri }}` (network) or `source={require(...)}` (bundled file), and it needs a size for network images. `ScrollView` is the component that scrolls; a `View` never does.**

## Analogy
A network `Image` is a **parcel that has not arrived yet**: the app must reserve a window of the right size before the picture shows up, so you give it `width` and `height`. A `ScrollView` is a **long photo strip behind a window**: the window is as big as the screen and the strip slides behind it.

## Key points
- Network images: `source={{ uri }}` + `style={{ width, height }}`. No size means it renders with 0 x 0.
- Bundled images: `require("./a.png")`. React Native reads the size from the file; `@2x` and `@3x` variants are picked automatically.
- `resizeMode`: `cover` (fill and crop), `contain` (fit inside), `stretch`, `center`.
- Accessibility: `accessibilityLabel` is the `alt` text; decorative images can use `accessible={false}`.
- `ScrollView` renders **all** children at once: fine for a few items. Use `FlatList` for long lists (it virtualises).
- `horizontal` scrolls sideways. `showsHorizontalScrollIndicator={false}` hides the bar. `contentContainerStyle` styles the inner content box (padding, gap).
- Expo extras: `expo-image` (`npx expo install expo-image`) adds caching, blurhash placeholders and transitions. Assets in `assets/` are bundled with `require`.
- A fallback (initials, placeholder) is just a conditional render. There is no `onerror` attribute; use `onError` on `Image` if needed.

## What to say in the interview
"A remote `Image` has no intrinsic size, so I always give it `width` and `height` in its style and a `resizeMode`, usually `cover`. I add `accessibilityLabel` for screen readers. For a short scrollable row I use `ScrollView horizontal`; for long data I switch to `FlatList` because `ScrollView` renders every child up front. In an Expo app I'd reach for `expo-image` when I need caching and placeholders."

## Common mistakes
- A network `Image` without `width` and `height` (nothing shows).
- Using `source="https://..."` or `src=` (the prop is an object `{ uri }`).
- Putting `require()` in a `uri` object, or building the path dynamically (`require` must be static).
- Expecting a `View` with `overflow: "scroll"` to scroll.
- Rendering 500 items in a `ScrollView` and wondering why it is slow.
- Forgetting `accessibilityLabel`.

## Syntax cheat sheet
```jsx
<Image source={{ uri }} style={{ width: 48, height: 48, borderRadius: 24 }} resizeMode="cover" accessibilityLabel="..." />
<Image source={require("./logo.png")} />          // bundled file, static path only
<ScrollView horizontal contentContainerStyle={{ gap: 12, padding: 16 }}>{items}</ScrollView>
```
Why: `contentContainerStyle` is how you pad and space the scrolled content, not `style`.

## Common follow-up questions
- When do you choose FlatList or FlashList over ScrollView?
- How does `resizeMode` differ from `expo-image`'s `contentFit`?
- How would you show a placeholder while the image loads (`onLoad`, `defaultSource`, blurhash)?
- How do you make a scroll view refreshable (`RefreshControl`)?
