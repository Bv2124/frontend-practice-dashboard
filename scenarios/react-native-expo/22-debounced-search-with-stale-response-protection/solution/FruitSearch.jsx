import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

/**
 * WHAT:  A search box with a 300 ms debounce, loading / no-results states and protection
 *        against stale (out of order) responses.
 * WHY:   Search-as-you-type is a top machine-coding question. The follow up is always
 *        "what if an older request answers last?", which is a race condition.
 * HOW:
 *   1. Keep query, results and a status string ("idle" | "loading" | "done").
 *   2. One useEffect keyed on the query starts a 300 ms timer; its cleanup clears the timer.
 *   3. The same effect owns a `cancelled` flag that the cleanup flips.
 *   4. After the await, only an un-cancelled run may update state.
 * EDGE CASES: blank query (no call), query changes while loading, empty result array.
 */
export default function FruitSearch({ searchApi }) {
  // STEP 1: state. `status` is one value so loading / done / idle never disagree.
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    // STEP 2: blank input is its own case: reset and never hit the API.
    const q = query.trim();
    if (!q) {
      setStatus("idle");
      setResults([]);
      return;
    }

    // STEP 3: `cancelled` belongs to THIS effect run, that is, to this query.
    // COMMON MISTAKE: one shared variable (or none) lets a slow old answer win.
    let cancelled = false;

    // Debounce: fire only if no new keystroke arrives within 300 ms.
    // Analogy: a lift door that keeps re-opening while people step in.
    const timer = setTimeout(async () => {
      setStatus("loading");
      const data = await searchApi(q);
      // STEP 4: a newer query started (or we unmounted) while we waited: drop this answer.
      if (cancelled) return;
      setResults(data);
      setStatus("done");
    }, 300);

    // The cleanup runs before the next effect run (the next keystroke) and on unmount.
    // INTERVIEW TIP: say that AbortController would cancel the network call itself.
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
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
