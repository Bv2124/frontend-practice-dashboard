# Pressable and press feedback

Finish `PrimaryButton` in `PrimaryButton.jsx`. It is a reusable button with tap feedback. The tests in `PrimaryButton.test.jsx` are given.

| Behaviour | Result |
|---|---|
| renders | a button named by the `title` prop (`accessibilityRole="button"`, label inside a `Text`) |
| tap | calls `onPress` once per press |
| `disabled` | `onPress` is **not** called; the button is announced as disabled and drawn faded (`opacity: 0.4`) |
| pressed | while the finger is down the background is the darker blue `#1d4ed8`; normally `#2563eb` |
| released | goes back to `#2563eb` |

## What is different from the web

| Web | React Native |
|---|---|
| `<button onClick={fn}>` | `<Pressable onPress={fn}>` |
| `button:active { ... }` in CSS | `style={({ pressed }) => ...}` |
| button text is a child | the label is a `<Text>` child (no text directly in `Pressable`) |
| `disabled` attribute | `disabled` prop + `accessibilityState={{ disabled }}` |
| native button role | you set `accessibilityRole="button"` yourself |

`Pressable` replaces the older `TouchableOpacity`, `TouchableHighlight` and `TouchableWithoutFeedback`: one component where you decide the feedback with styles. Test on a real device with Expo Go: the pressed colour only shows when a finger is on the screen.

## Syntax you need

```jsx
import { Pressable, Text, StyleSheet } from "react-native";

<Pressable
  accessibilityRole="button"
  onPress={onPress}
  disabled={disabled}
  style={({ pressed }) => [styles.button, pressed && styles.pressed]}
>
  <Text style={styles.label}>Save</Text>
</Pressable>;

const styles = StyleSheet.create({
  button: { backgroundColor: "#2563eb", padding: 12, borderRadius: 8 },
  pressed: { backgroundColor: "#1d4ed8" },
  label: { color: "#ffffff" },
});
```

## How it is checked

- found with `getByRole("button", { name })`
- one tap calls `onPress` once
- when `disabled`, tapping does nothing, the button is disabled and has `opacity: 0.4`
- pressing (key down) makes the background darker, releasing restores it (the test simulates a finger down with a key press, as react-native-web does for keyboards)
