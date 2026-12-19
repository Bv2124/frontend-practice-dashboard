# Platform-specific code (Platform.OS, Platform.select)

`SettingsHeader` in `SettingsHeader.jsx` looks the same everywhere. Make it behave per platform. The tests in `SettingsHeader.test.jsx` are given; they set `Platform.OS` to `"ios"`, `"android"` or leave it as `"web"`, and restore it after each test.

| Platform | Header style (`testID="app-header"`) | Back hint (`testID="back-hint"`) | Map button name |
|---|---|---|---|
| ios | `background-color: rgb(0, 122, 255)`, `padding-top: 44px` | `Swipe from the left edge to go back` | `Open in Apple Maps` |
| android | `background-color: rgb(0, 150, 136)`, `padding-top: 24px` | `Press the system back button` | `Open in Google Maps` |
| web (anything else) | `background-color: rgb(120, 120, 120)`, `padding-top: 8px` | `Use the browser back button` | `Open in browser` |

Use `Platform.select` for the style and the hint, and `Platform.OS` for the button label, so you practise both.

## Syntax you need

```jsx
import { Platform, StyleSheet } from "react-native";

const label = Platform.OS === "ios" ? "Share" : "Send";          // simple branch

const hint = Platform.select({                                    // value per platform
  ios: "Swipe back",
  android: "Press back",
  default: "Use the browser",                                     // everything else
});

const styles = StyleSheet.create({
  headerIos: { paddingTop: 44 },
  headerAndroid: { paddingTop: 24 },
});
<View style={Platform.select({ ios: styles.headerIos, android: styles.headerAndroid })} />
```

Other tools: `Platform.Version`, file suffixes (`Header.ios.jsx`, `Header.android.jsx`, picked by the bundler), and `Platform.select({ native: ..., default: ... })` for "phone vs web".

**Expo:** `npx expo start` lets you press `i`, `a` or `w` (iOS, Android, web) and the same code runs with a different `Platform.OS`, so the `default` branch matters for Expo web.

> Test runner note: `react-native-web`'s own `Platform.select` only understands `web` and `default`, so the test file replaces `select` with the real native behaviour while `Platform.OS` is faked. This is only needed in tests.

## How it is checked

- web: grey header, `padding-top: 8px`, browser hint and `Open in browser`
- ios: blue header, `padding-top: 44px`, swipe hint, `Open in Apple Maps`
- android: teal header, `padding-top: 24px`, system back hint, `Open in Google Maps`
- the tests restore `Platform.OS` afterwards, so the next test starts clean
