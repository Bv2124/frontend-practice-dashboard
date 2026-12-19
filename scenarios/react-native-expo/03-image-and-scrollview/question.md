# Image and ScrollView

Finish `Gallery.jsx`. It exports an `Avatar` (a round profile picture) and a `Gallery` that shows a row of people you can **scroll sideways**. The tests in `Gallery.test.jsx` are given.

| Piece | Requirement |
|---|---|
| `Avatar` with a `uri` | an `Image` with `source={{ uri }}` and an explicit **48 x 48** size, round (`borderRadius: 24`) |
| `Avatar` accessibility | `accessibilityLabel` = `"<name>'s avatar"` (screen readers read it) |
| `Avatar` crop | `resizeMode="cover"` |
| `Avatar` without a `uri` | no `Image`; show the initials (`"AL"` for Ada Lovelace) inside a `View` + `Text` |
| `Gallery` | a **horizontal** `ScrollView` (testID `gallery`) containing one avatar and the name for every person |

## What is different from the web

| Web | React Native |
|---|---|
| `<img src="a.png" alt="..." />` | `<Image source={{ uri: "https://..." }} accessibilityLabel="..." />` |
| size comes from the file | a **network** image needs `width` and `height` in `style` |
| `object-fit: cover` | `resizeMode="cover"` |
| `<img src="/logo.png">` | `source={require("./logo.png")}` (bundled, size known) |
| `overflow: auto` | `<ScrollView>` (a `View` never scrolls) |

In Expo projects the `expo-image` package is the faster, caching replacement for `Image` (`npx expo install expo-image`). It is not installed here, so use `Image` from `react-native`.

## Syntax you need

```jsx
import { Image, ScrollView, View, Text } from "react-native";

<Image
  source={{ uri: "https://example.com/a.png" }}
  style={{ width: 48, height: 48, borderRadius: 24 }}
  resizeMode="cover"
  accessibilityLabel="Ada's avatar"
/>;

<ScrollView horizontal showsHorizontalScrollIndicator={false}>
  <View>{/* children */}</View>
</ScrollView>;
```

## How it is checked

- the image has the right `src` (the `uri`), 48 x 48, and a rounded border
- the screen reader label is `Ada Lovelace's avatar`
- the image uses `resizeMode="cover"`
- no `uri` gives initials and no image
- the gallery is a horizontal `ScrollView` that contains every name
