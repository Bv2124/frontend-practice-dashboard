# Platform-specific code (Platform.OS, Platform.select)

**React Native runs the same JavaScript on iOS, Android (and web with Expo), and `Platform` is how you branch where they must differ.** `Platform.OS` is a string, `Platform.select` picks a value from an object, and file suffixes (`.ios.js`, `.android.js`) swap whole files.

## Analogy
One **recipe** (your code) cooked in three kitchens (iOS, Android, web). Most steps are identical. `Platform.select` is a sticky note "in the Android kitchen use the gas hob, in the iOS kitchen the induction one". File suffixes are three different recipe cards for a dish that is completely different.

## Key points
- `Platform.OS`: `"ios" | "android" | "web"` (also `"windows"`, `"macos"`). Good for a one off `if`.
- `Platform.select({ ios, android, native, web, default })`: returns the matching value; works for styles, numbers, components and strings. Always give a `default` or `native` fallback.
- `Platform.Version`: iOS version string or Android API number, for version gates (for example Android 13 notification permission).
- `.ios.jsx` / `.android.jsx` suffix: the bundler picks the file, so `import Header from "./Header"` stays the same. Use it when the two implementations share almost nothing.
- Typical differences: shadows (iOS `shadow*` vs Android `elevation`), status bar and safe area padding, back gesture vs back button, permission flows, keyboard behaviour, default fonts.
- Prefer measuring or APIs over numbers: use `SafeAreaView` / `react-native-safe-area-context` instead of hard coding `44`. This scenario hard codes it only to make a visible, testable difference.
- Expo: a single codebase runs on all three; press `i`, `a` or `w` in the Expo CLI. The `default` branch is what Expo web uses.
- Test runner note: `react-native-web` implements `Platform.select` for web only. In tests we set `Platform.OS` and also swap `select` for native behaviour, then restore both.

## What to say in the interview
"I keep platform branches small and close to the value: `Platform.select` for style or text differences, `Platform.OS` for a quick condition, and a `.ios`/`.android` file split when the implementations really differ. I always provide a `default` so Expo web does not break, and I read the platform when rendering, not in a hidden global, which also makes it easy to test by setting `Platform.OS` in the test."

## Common mistakes
- No `default`: `Platform.select({ ios: 1, android: 2 })` returns `undefined` on web.
- Using `Platform.OS === "android"` and forgetting the web case, so the "else" branch is iOS code running on web.
- Putting `Platform.select` into a module level constant, then wondering why a test that changes `Platform.OS` later sees the old value.
- Branching on the OS when you should branch on a capability (does this device have a notch? use safe area insets).
- Forgetting to restore `Platform.OS` after a test: other tests then run as "ios".

## Syntax cheat sheet
```jsx
Platform.OS                                  // "ios" | "android" | "web"
Platform.select({ ios: "A", android: "B", default: "C" })
Platform.select({ native: styles.native, default: styles.web })
Platform.Version                             // iOS "17.0" / Android 34
// files: Header.ios.jsx  Header.android.jsx  ->  import Header from "./Header"
```
Why: the bundler and `Platform` give you one import path and one component tree with small, explicit differences.

## Common follow-up questions
- How would you test platform specific code (what exactly do you set and restore)?
- When is `Platform.select` better than a file suffix, and the other way round?
- How do you read device capabilities (notch, dynamic island, foldables) instead of the OS?
- What differs between iOS and Android for shadows, keyboard and permissions?
