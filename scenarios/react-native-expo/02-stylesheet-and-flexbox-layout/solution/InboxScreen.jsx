import { StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  An inbox screen laid out only with StyleSheet and flexbox.
 * WHY:   "How does layout work in React Native?" is asked in every RN interview. The
 *        answer is flexbox with a column default, plus style arrays instead of CSS classes.
 * HOW:
 *   1. StyleSheet.create holds every style once, as camelCase objects with plain numbers.
 *   2. The root has flex: 1 so it fills the phone.
 *   3. The header uses flexDirection "row" + justifyContent + alignItems.
 *   4. The badge merges a base style and an optional alert style with an array.
 *   5. Three tabs get flex: 1 so they split the row evenly.
 * EDGE CASES: unread = 0 must not show the red colour; the base padding must stay in both states.
 */
const TABS = ["Inbox", "Sent", "Drafts"];

export default function InboxScreen({ unread = 0 }) {
  return (
    // STEP 1: flex: 1 on the root. Without it the screen is only as tall as its content.
    <View testID="screen" style={styles.screen}>
      {/* STEP 2: row + space-between + center. Main axis = horizontal because of "row". */}
      <View testID="header" style={styles.header}>
        <Text style={styles.title}>Inbox</Text>

        {/* STEP 3: style array. The base style always applies, the alert style only when unread > 0. */}
        {/* INTERVIEW TIP: `false` inside a style array is ignored, so && is the usual pattern. */}
        <View testID="badge" style={[styles.badge, unread > 0 && styles.badgeAlert]}>
          <Text style={styles.badgeText}>{unread}</Text>
        </View>
      </View>

      {/* No flexDirection here: this View keeps the default column. */}
      <View testID="tabs-wrapper">
        {/* STEP 4: the row of tabs, every tab flex: 1 = equal share of the width. */}
        <View style={styles.tabs}>
          {TABS.map((name) => (
            <View key={name} testID="tab" style={styles.tab}>
              <Text>{name}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

// COMMON MISTAKE: expecting row as the default (that is the web). RN is column unless you say row.
// COMMON MISTAKE: writing "8px" or kebab-case keys. RN wants numbers and camelCase.
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f3f4f6", padding: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "bold" },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10, backgroundColor: "#9ca3af" },
  badgeAlert: { backgroundColor: "#ef4444" },
  badgeText: { color: "#ffffff", fontWeight: "bold" },
  tabs: { flexDirection: "row", marginTop: 16 },
  tab: { flex: 1, alignItems: "center", padding: 8 },
});
