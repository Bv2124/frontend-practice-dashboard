import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { fetchArticles } from "./api";

// Fill in the TODOs. The tests in Articles.test.jsx are the spec.
export default function Articles({ topic = "react" }) {
  // One status instead of three booleans: "loading" | "error" | "success".
  const [status, setStatus] = useState("loading");
  const [items, setItems] = useState([]);
  // A number in the effect's dependency array: bumping it re-runs the effect (Retry).
  const [attempt, setAttempt] = useState(0);

  // TODO 1: fetch in useEffect(..., [topic, attempt]).
  //   - setStatus("loading") first
  //   - let cancelled = false; fetchArticles(topic).then(rows => { if (!cancelled) {...} }).catch(...)
  //   - on success: setItems(rows) and setStatus("success"); on failure: setStatus("error")
  //   - return () => { cancelled = true; }   (cleanup)
  void useEffect;
  void fetchArticles;
  void setItems;
  void setAttempt;
  void setStatus;

  // TODO 2: when status is "error" return the message "Something went wrong" and a Retry Pressable
  //         (accessibilityRole="button", onPress bumps `attempt`).
  // TODO 3: when status is "success" and items is empty return <Text>No articles found</Text>.
  // TODO 4: when status is "success" return a FlatList (data, keyExtractor, renderItem with <Text>).
  void FlatList;
  void Pressable;
  void items;

  return (
    <View style={styles.container}>
      <ActivityIndicator testID="loading" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  row: { paddingVertical: 8 },
  error: { color: "#b00020", marginBottom: 8 },
});
void Text;
