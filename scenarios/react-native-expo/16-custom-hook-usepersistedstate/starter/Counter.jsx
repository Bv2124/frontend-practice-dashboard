import { Pressable, StyleSheet, Text, View } from "react-native";
import { usePersistedState } from "./usePersistedState";

// Demo component (given, do not edit): a counter that remembers its value between launches.
export default function Counter() {
  const [count, setCount, ready] = usePersistedState("count", 0);

  if (!ready) {
    return (
      <View style={styles.container}>
        <Text testID="loading">Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>{`Count: ${count}`}</Text>
      <Pressable accessibilityRole="button" style={styles.button} onPress={() => setCount((c) => c + 1)}>
        <Text>Increment</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  button: { padding: 8, borderWidth: 1, borderColor: "#333", marginTop: 8 },
});
