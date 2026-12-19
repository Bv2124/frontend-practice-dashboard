import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A notes list with a header, an empty state and pull to refresh.
 * WHY:   Every real list screen needs "loading / empty / refresh". Interviewers check that
 *        you know the FlatList slots and who owns the `refreshing` flag (you do).
 * HOW:
 *   1. Keep the notes and a `refreshing` boolean in state.
 *   2. handleRefresh: flag on, await the loader, flag off in `finally`.
 *   3. Pass data, renderItem, keyExtractor to FlatList.
 *   4. ListHeaderComponent + ListEmptyComponent fill the edges of the list.
 *   5. refreshing + onRefresh enable pull to refresh; a Reload button calls the same handler.
 * EDGE CASES: second reload while loading is ignored; the spinner always stops (finally).
 */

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
  // STEP 1: data plus the flag we own.
  const [notes, setNotes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // STEP 2: one handler used by the pull gesture AND the Reload button.
  async function handleRefresh() {
    // EDGE CASE: ignore a second request while one is running.
    if (refreshing) return;
    setRefreshing(true);
    try {
      setNotes(await loadNotes());
    } finally {
      // COMMON MISTAKE: setting this only on success leaves a stuck spinner after an error.
      setRefreshing(false);
    }
  }

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={handleRefresh} style={styles.button}>
        <Text>Reload</Text>
      </Pressable>
      {/* The pull to refresh spinner is native on a device. This one is visible in tests. */}
      {refreshing && <ActivityIndicator testID="refreshing-indicator" />}

      {/* STEP 3: the usual FlatList props. */}
      <FlatList
        data={notes}
        renderItem={({ item }) => <Text style={styles.note}>{item.text}</Text>}
        keyExtractor={(item) => item.id}
        // STEP 4: header always renders; the empty component only when data is [].
        ListHeaderComponent={<Text style={styles.header}>Notes ({notes.length})</Text>}
        ListEmptyComponent={<Text style={styles.empty}>No notes yet</Text>}
        // STEP 5: pull to refresh. `refreshing` is CONTROLLED by us, RN never flips it.
        // INTERVIEW TIP: pass the function itself (onRefresh={handleRefresh}), do not call it.
        refreshing={refreshing}
        onRefresh={handleRefresh}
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
