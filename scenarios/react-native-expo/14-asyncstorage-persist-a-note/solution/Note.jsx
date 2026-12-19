import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

/**
 * WHAT:  A one-note pad that is saved with AsyncStorage and restored on the next launch.
 * WHY:   Persisting small data is the first thing every mobile app needs. Interviewers
 *        check that you know AsyncStorage is async, string-only and unencrypted.
 * HOW:
 *   1. `ready` starts false; an effect reads the key and then flips it to true.
 *   2. While not ready we render a spinner instead of the input.
 *   3. Save and Clear are async handlers that await the storage call, then update the UI.
 * EDGE CASES: missing key returns null; unmount before the read ends; secrets do NOT belong here.
 */
export const NOTE_KEY = "note";

export default function Note() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  // STEP 1: a `ready` flag. Analogy: the "please wait" sign while the locker attendant fetches your bag.
  // COMMON MISTAKE: rendering the input straight away. A quick Save could then overwrite the stored note with "".
  const [ready, setReady] = useState(false);

  // STEP 2: read once on mount. Every AsyncStorage call returns a Promise.
  useEffect(() => {
    let cancelled = false; // do not set state if the screen is gone
    AsyncStorage.getItem(NOTE_KEY).then((saved) => {
      if (cancelled) return;
      setText(saved ?? ""); // INTERVIEW TIP: a missing key is null, so fall back to ""
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  // COMMON MISTAKE: useEffect(async () => {...}). An effect must return a cleanup function, not a Promise.

  // STEP 3: save with async/await. Values must be strings (JSON.stringify objects first).
  const save = async () => {
    await AsyncStorage.setItem(NOTE_KEY, text);
    setStatus("Saved");
  };

  // STEP 4: clear removes the key and resets the UI.
  const clear = async () => {
    await AsyncStorage.removeItem(NOTE_KEY);
    setText("");
    setStatus("");
  };

  // STEP 5: two phases, reading and ready.
  if (!ready) {
    return (
      <View style={styles.container}>
        <ActivityIndicator testID="loading" />
      </View>
    );
  }

  // INTERVIEW TIP: AsyncStorage is not encrypted. Tokens and passwords belong in expo-secure-store.
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={(t) => {
          setText(t);
          setStatus("");
        }}
        placeholder="Write a note"
      />
      <View style={styles.row}>
        <Pressable accessibilityRole="button" style={styles.button} onPress={save}>
          <Text>Save</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.button} onPress={clear}>
          <Text>Clear</Text>
        </Pressable>
      </View>
      {status ? <Text>{status}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: { borderWidth: 1, borderColor: "#999", padding: 8, marginBottom: 8 },
  row: { flexDirection: "row", gap: 8 },
  button: { padding: 8, borderWidth: 1, borderColor: "#333" },
});
