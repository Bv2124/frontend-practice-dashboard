# Pressable and press feedback

**`Pressable` is the core component for anything tappable: you give it `onPress`, and a `style` function that receives `{ pressed }` so you can show feedback.** There is no `onClick` in React Native.

## Analogy
`Pressable` is a **doorbell button with a light**: pushing it (`onPress`) rings the bell, and while your finger is on it the light changes (`pressed` style). You decide what the light looks like; the old `TouchableOpacity` always used the same one.

## Key points
- `onPress` fires after a full tap (finger down and up on the same element). `onPressIn` / `onPressOut` fire at the start and end; `onLongPress` after a delay.
- `style={({ pressed }) => ...}` is evaluated again when the press state changes, so you get instant feedback without `useState`.
- `disabled` blocks all press events. Style it as well, otherwise users think the app is broken.
- Accessibility: `accessibilityRole="button"`, `accessibilityLabel` (when the visible text is not enough) and `accessibilityState={{ disabled }}`.
- Touch targets should be at least about 44 x 44 points: use padding, or `hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}` to enlarge the tap area.
- Text lives in a `Text` child. Pressing the text counts as pressing the `Pressable`.
- `android_ripple={{ color }}` adds the Material ripple on Android.
- Expo: `expo-haptics` adds a vibration on press (`npx expo install expo-haptics`).
- `Button` from `react-native` exists but has no custom style; real apps build their own button from `Pressable`.

## What to say in the interview
"I use `Pressable` for every tappable thing. `onPress` replaces `onClick`, and because `style` can be a function of `{ pressed }` I can darken the button while the finger is down without any extra state. I always set `accessibilityRole=\"button\"` and the disabled state, and I give small icons a `hitSlop`. `TouchableOpacity` still works but is legacy: Pressable lets me control the feedback."

## Common mistakes
- Using `onClick` (it is ignored on native).
- Putting a string directly inside `Pressable` instead of `Text`.
- Reaching for `useState` to track the pressed state when `({ pressed })` does it.
- Disabling a button but giving no visual change.
- A tiny icon with no padding or `hitSlop` (hard to tap).
- Forgetting `accessibilityRole`, so a screen reader says nothing useful.

## Syntax cheat sheet
```jsx
<Pressable
  onPress={onPress}
  disabled={disabled}
  accessibilityRole="button"
  accessibilityState={{ disabled }}
  style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
>
  <Text>{title}</Text>
</Pressable>
```
Why: the style function gets the press state for free; the array merges the variants.

## Common follow-up questions
- What is the difference between `Pressable`, `TouchableOpacity` and `Button`?
- How do you stop a double tap from submitting twice?
- How would you make a list row pressable inside a `FlatList` (`renderItem`)?
- How does the Android ripple differ from iOS highlight feedback?
