import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A settings header whose style, hint and button label change per platform.
 * WHY:   "How do you write platform specific code?" is a standard React Native question.
 *        Interviewers want Platform.OS, Platform.select AND the file suffix option.
 * HOW:
 *   1. Define one style per platform in StyleSheet.create (plus a web fallback).
 *   2. Choose the style with Platform.select at RENDER time.
 *   3. Choose the hint text with Platform.select (with a default).
 *   4. Choose the button label with a plain Platform.OS check.
 * EDGE CASES: web (and anything unknown) uses the `default` branch.
 */
export default function SettingsHeader() {
  // STEP 1 happens below in `styles`. STEP 2: pick the style when the component renders.
  // COMMON MISTAKE: a module level `const headerStyle = Platform.select(...)` is computed
  // once at import time. A test (or hot reload) that changes Platform.OS later would not see it.
  const headerStyle = Platform.select({
    ios: styles.headerIos,
    android: styles.headerAndroid,
    default: styles.headerWeb,
  });

  // STEP 3: Platform.select works for any value, here a string.
  // INTERVIEW TIP: always give a `default` (or `native`), otherwise web gets `undefined`.
  const backHint = Platform.select({
    ios: "Swipe from the left edge to go back",
    android: "Press the system back button",
    default: "Use the browser back button",
  });

  // STEP 4: Platform.OS is a plain string, fine for a small condition.
  let mapLabel = "Open in browser";
  if (Platform.OS === "ios") mapLabel = "Open in Apple Maps";
  else if (Platform.OS === "android") mapLabel = "Open in Google Maps";

  return (
    <View>
      <View testID="app-header" style={[styles.header, headerStyle]}>
        <Text style={styles.title}>Settings</Text>
      </View>
      <Text testID="back-hint">{backHint}</Text>
      <Pressable accessibilityRole="button" style={styles.button}>
        <Text>{mapLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingBottom: 12, paddingHorizontal: 16 },
  // Hard coded paddings only to make the difference visible. Real apps use safe area insets.
  headerIos: { backgroundColor: "rgb(0, 122, 255)", paddingTop: 44 },
  headerAndroid: { backgroundColor: "rgb(0, 150, 136)", paddingTop: 24 },
  headerWeb: { backgroundColor: "rgb(120, 120, 120)", paddingTop: 8 },
  title: { color: "rgb(255, 255, 255)", fontSize: 20, fontWeight: "bold" },
  button: { padding: 12 },
});
