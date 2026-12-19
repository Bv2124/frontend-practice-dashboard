import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

// `searchApi(query)` resolves to an array of strings. Its latency varies per query.
export default function FruitSearch({ searchApi }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "done"

  useEffect(() => {
    // TODO 1: an empty (or blank) query resets to idle, clears results and does NOT call the API.
    // TODO 2: debounce: wait 300 ms with setTimeout before calling the API, and return a cleanup
    //         that clears the timer, so every keystroke cancels the previous timer.
    // TODO 3: stale protection: `let cancelled = false;` set to true in the cleanup,
    //         and `if (cancelled) return;` after the await.
    if (!query) return;
    setStatus("loading");
    searchApi(query).then((data) => {
      setResults(data);
      setStatus("done");
    });
  }, [query, searchApi]);

  return (
    <View style={styles.screen}>
      <TextInput placeholder="Search fruit" value={query} onChangeText={setQuery} style={styles.input} />
      {status === "idle" && <Text>Type to search fruit</Text>}
      {status === "loading" && (
        <View>
          <ActivityIndicator />
          <Text>Searching...</Text>
        </View>
      )}
      {status === "done" && results.length === 0 && <Text>{`No results for "${query}"`}</Text>}
      <FlatList data={results} keyExtractor={(name) => name} renderItem={({ item }) => <Text style={styles.row}>{item}</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16 },
  input: { borderWidth: 1, padding: 8, marginBottom: 12 },
  row: { paddingVertical: 8 },
});
