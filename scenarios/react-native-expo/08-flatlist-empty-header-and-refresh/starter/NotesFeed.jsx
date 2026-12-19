import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

// A fake "server call": resolves after 600 ms. Tests pass their own `loadNotes`.
function fakeLoadNotes() {
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve([
          { id: "n1", text: "Buy milk" },
          { id: "n2", text: "Read the Expo docs" },
        ]),
      600,
    ),
  );
}

export default function NotesFeed({ loadNotes = fakeLoadNotes }) {
  const [notes, setNotes] = useState([]);
  // TODO 1: add `const [refreshing, setRefreshing] = useState(false);` (YOU own this flag).
  const refreshing = false;

  async function handleRefresh() {
    // TODO 2: ignore the call if `refreshing` is already true.
    //         Then setRefreshing(true); try { setNotes(await loadNotes()); } finally { setRefreshing(false); }
    //         Hint: `finally` stops the spinner even when the load throws.
  }

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={handleRefresh} style={styles.button}>
        <Text>Reload</Text>
      </Pressable>
      {/* TODO 3: show <ActivityIndicator testID="refreshing-indicator" /> only while `refreshing` is true. */}

      <FlatList
        data={notes}
        renderItem={({ item }) => <Text style={styles.note}>{item.text}</Text>}
        keyExtractor={(item) => item.id}
        // TODO 4: add ListHeaderComponent={<Text style={styles.header}>Notes ({notes.length})</Text>}
        // TODO 5: add ListEmptyComponent={<Text style={styles.empty}>No notes yet</Text>}
        // TODO 6: add refreshing={refreshing} and onRefresh={handleRefresh} (pass the function, do not call it).
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  button: { padding: 8, marginBottom: 8, backgroundColor: "rgb(230, 230, 230)" },
  header: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  empty: { color: "rgb(120, 120, 120)", paddingVertical: 24 },
  note: { paddingVertical: 8 },
});
