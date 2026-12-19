import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { fetchArticles } from "./api";

/**
 * WHAT:  A screen that loads articles for a topic and shows the four states:
 *        loading, error (with Retry), empty and data.
 * WHY:   Every real screen fetches data. Interviewers check that you handle more than
 *        the happy path and that you know the cleanup / race condition problem.
 * HOW:
 *   1. One `status` state plus the `items`; a numeric `attempt` drives Retry.
 *   2. useEffect fetches when `topic` or `attempt` changes, guarded by a cancel flag.
 *   3. The render picks the UI from `status` (early returns).
 * EDGE CASES: empty list is not an error; a slow old response must not win; unmount mid request.
 */
export default function Articles({ topic = "react" }) {
  // STEP 1: state. One status beats three booleans that can disagree.
  // COMMON MISTAKE: `loading`, `error` and `empty` booleans, where two can be true at once.
  const [status, setStatus] = useState("loading");
  const [items, setItems] = useState([]);
  const [attempt, setAttempt] = useState(0);

  // STEP 2: fetch in an effect. It re-runs when the topic changes or Retry bumps `attempt`.
  useEffect(() => {
    // Analogy: a "cancelled order" ticket. If the customer left, nobody serves the tray.
    let cancelled = false;
    setStatus("loading"); // COMMON MISTAKE: forgetting this, so an old error stays on screen during a retry
    fetchArticles(topic)
      .then((rows) => {
        if (cancelled) return;
        setItems(rows);
        setStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setStatus("error");
      });
    // INTERVIEW TIP: the cleanup runs on unmount AND before the effect re-runs, so a slow
    // response for the previous topic is ignored (it cannot overwrite the newer one).
    return () => {
      cancelled = true;
    };
  }, [topic, attempt]);

  // STEP 3: loading state. ActivityIndicator is React Native's spinner.
  if (status === "loading") {
    return (
      <View style={styles.container}>
        <ActivityIndicator testID="loading" />
      </View>
    );
  }

  // STEP 4: error state with a Retry button. Pressable is the RN replacement for <button>.
  if (status === "error") {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Something went wrong</Text>
        <Pressable accessibilityRole="button" onPress={() => setAttempt((a) => a + 1)}>
          <Text>Retry</Text>
        </Pressable>
      </View>
    );
  }

  // STEP 5: empty state. INTERVIEW TIP: "no results" is a normal outcome, give it its own message.
  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <Text>No articles found</Text>
      </View>
    );
  }

  // STEP 6: data state. FlatList only renders the rows near the screen (virtualised).
  // COMMON MISTAKE: ScrollView + items.map for long lists, or a missing keyExtractor.
  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(a) => String(a.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  row: { paddingVertical: 8 },
  error: { color: "#b00020", marginBottom: 8 },
});
