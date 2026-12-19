# Animated: fade and slide in

**React Native's `Animated` API changes a style value over time without re-rendering the component on every frame.** You keep an `Animated.Value` in a ref, drive it with `Animated.timing`, and hand it to an `Animated.View`.

## Analogy
An `Animated.Value` is a **dimmer knob on a wall**. You do not rebuild the room each frame (re-render); you just turn the knob from 0 to 1 and the lamp (the `Animated.View`) follows. `interpolate` is a gear that turns the knob's 0 to 1 into other units: 0 to 1 becomes 24 px down to 0 px.

## Key points
- `useRef(new Animated.Value(0)).current`: the value lives across renders and is **not** state (changing it must not re-render React).
- Only `Animated.View / Text / Image / ScrollView` read Animated values from `style`.
- `Animated.timing(value, { toValue, duration, easing, useNativeDriver })` animates once; `.start(callback)` runs it. `Animated.parallel([...])` runs several together, `Animated.sequence([...])` one after another, `Animated.stagger` with a delay.
- `value.interpolate({ inputRange, outputRange })` maps one number range to another (pixels, degrees `"0deg" -> "360deg"`, colours).
- **`useNativeDriver: true`** sends the whole animation to the native UI thread once, so it stays at 60 fps even when the JS thread is busy. It only supports non-layout props: `opacity` and `transform`. It cannot animate `width`, `height`, `top`, `backgroundColor`... In this test environment there is no native module, so we pass `false`. On a device, use `true` for opacity and transform.
- Stop animations in the effect cleanup (`animation.stop()`), otherwise a finished screen can keep animating.
- **react-native-reanimated** (the Expo default for serious animation) runs worklets on the UI thread, supports gestures (`react-native-gesture-handler`), shared values (`useSharedValue`), `useAnimatedStyle`, `withTiming`, `withSpring`, and layout animations (`entering={FadeIn}`). Reach for it for gesture-driven, interruptible or complex animations.

## What to say in the interview
"I keep the `Animated.Value` in a `useRef` so it survives renders, run `Animated.timing` inside `useEffect`, and render an `Animated.View` whose style uses the value. For a fade and slide I run two timings in `Animated.parallel` and interpolate the progress into a `translateY`. In production I pass `useNativeDriver: true` for opacity and transform so the animation runs on the UI thread, and I switch to Reanimated if I need gestures or interruptible animations."

## Common mistakes
- Creating the value in the component body (`new Animated.Value(0)` without `useRef`): the animation restarts on every render.
- Putting an Animated value on a plain `View` (it ignores it or crashes).
- `useNativeDriver: true` with `width`, `height` or `backgroundColor`: it throws. Native driver is for `opacity` and `transform` only.
- Mixing native and JS driven animations on the same value.
- Animating with `setState` on every tick instead of `Animated`: janky and slow.
- Forgetting cleanup: `animation.stop()` when the component unmounts or the direction flips.

## Syntax cheat sheet
```jsx
const progress = useRef(new Animated.Value(0)).current;

useEffect(() => {
  const anim = Animated.timing(progress, { toValue: visible ? 1 : 0, duration: 200, useNativeDriver: true });
  anim.start();
  return () => anim.stop();
}, [visible]);

const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [24, 0] });
<Animated.View style={{ opacity: progress, transform: [{ translateY }] }} />

// Reanimated version (package: react-native-reanimated)
const p = useSharedValue(0);
const style = useAnimatedStyle(() => ({ opacity: p.value }));
p.value = withTiming(1, { duration: 200 });
```

## Common follow-up questions
- Why is `useNativeDriver: true` faster, and what can it not animate?
- Animated vs Reanimated: when do you switch?
- How do you make an animation interruptible (user taps Hide halfway)?
- How would you test an animation without waiting for real time? (fake timers, or assert the end state with `waitFor`)
