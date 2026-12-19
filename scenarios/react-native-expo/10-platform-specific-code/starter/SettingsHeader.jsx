import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

export default function SettingsHeader() {
  // TODO 1: choose the header style per platform WHEN THE COMPONENT RENDERS:
  //         Platform.select({ ios: styles.headerIos, android: styles.headerAndroid, default: styles.headerWeb })
  //         Hint: do it inside the component, not in a module level constant.
  const headerStyle = styles.headerWeb;

  // TODO 2: choose the back hint with Platform.select and a default:
  //         ios: "Swipe from the left edge to go back", android: "Press the system back button",
  //         default: "Use the browser back button"
  const backHint = "Use the browser back button";

  // TODO 3: the map button label with Platform.OS:
  //         "ios" -> "Open in Apple Maps", "android" -> "Open in Google Maps", otherwise "Open in browser"
  const mapLabel = "Open in browser";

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
