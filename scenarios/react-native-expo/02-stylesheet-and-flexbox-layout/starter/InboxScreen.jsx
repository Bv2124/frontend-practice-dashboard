import { StyleSheet, Text, View } from "react-native";

const TABS = ["Inbox", "Sent", "Drafts"];

export default function InboxScreen({ unread = 0 }) {
  return (
    <View testID="screen" style={styles.screen}>
      <View testID="header" style={styles.header}>
        <Text style={styles.title}>Inbox</Text>

        {/* TODO 3: make the badge a style ARRAY: style={[styles.badge, unread > 0 && styles.badgeAlert]} */}
        <View testID="badge" style={styles.badge}>
          <Text style={styles.badgeText}>{unread}</Text>
        </View>
      </View>

      <View testID="tabs-wrapper">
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

const styles = StyleSheet.create({
  // TODO 1: the root must fill the phone: flex: 1 (the grey background and padding are already here).
  screen: { backgroundColor: "#f3f4f6", padding: 16 },
  // TODO 2: lay the header out in a row, push the children to both ends and centre them vertically:
  //         flexDirection: "row", justifyContent: "space-between", alignItems: "center"
  header: {},
  title: { fontSize: 22, fontWeight: "bold" },
  // The base badge style. It needs paddingHorizontal: 8 and the grey colour #9ca3af.
  badge: { paddingVertical: 2, borderRadius: 10 },
  // TODO 3b: the alert style: backgroundColor "#ef4444" (red). It is applied only when unread > 0.
  badgeAlert: {},
  badgeText: { color: "#ffffff", fontWeight: "bold" },
  tabs: { flexDirection: "row", marginTop: 16 },
  // TODO 4: every tab shares the row equally: flex: 1
  tab: { alignItems: "center", padding: 8 },
});
