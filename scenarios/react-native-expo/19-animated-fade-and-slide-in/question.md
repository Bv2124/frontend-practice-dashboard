# Animated: fade and slide in

Finish `FadeSlideCard` in `FadeSlideCard.jsx`. A card fades in and slides up when it mounts. A **Hide / Show** button animates it out and back in. The tests in `FadeSlideCard.test.jsx` are given.

| Moment | What the user sees | What the test reads |
|---|---|---|
| first frame | card is invisible and 24 px low | `opacity: 0`, `translateY(24px)` |
| after mount (about 200 ms) | card is fully visible, in place | `opacity: 1`, `translateY(0px)` |
| press `Hide` | card fades out and slides down, the button becomes `Show` | `opacity: 0`, `translateY(24px)` |
| press `Show` | card fades and slides back in, button becomes `Hide` | `opacity: 1`, `translateY(0px)` |

Rules:
- Keep the two `Animated.Value`s in `useRef` (one for fade, one for slide).
- Run fade and slide **together** with `Animated.parallel`.
- Turn the slide progress (0 to 1) into pixels with `interpolate` (24 px down to 0).
- Use `useNativeDriver: false` here (the test environment has no native driver).

## Syntax you need

```jsx
import { Animated, Pressable, Text } from "react-native";

const fade = useRef(new Animated.Value(0)).current;           // survives re-renders

Animated.parallel([
  Animated.timing(fade,  { toValue: 1, duration: 200, useNativeDriver: false }),
  Animated.timing(slide, { toValue: 1, duration: 200, useNativeDriver: false }),
]).start();

const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });

<Animated.View style={{ opacity: fade, transform: [{ translateY }] }} />
```

## How it is checked

- right after the first render the card is still at `opacity: 0` and `translateY(24px)`
- the mount animation ends at `opacity: 1` and `translateY(0px)` (the tests use `waitFor`)
- pressing `Hide` animates back to `opacity: 0` and `translateY(24px)` and the label flips to `Show`
- pressing `Show` animates back in
