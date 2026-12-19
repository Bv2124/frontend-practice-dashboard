import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export const NOTE_KEY = "note";

// Fill in the TODOs. The tests in Note.test.jsx are the spec.
export default function Note() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  // TODO 1: the value has not been read yet at first, so start with `useState(false)`.
  //         (The starter pretends it is ready, which is why saved notes never show up.)
  const [ready, setReady] = useState(true);

  // TODO 2: useEffect(() => {...}, []) that reads the note:
  //         let cancelled = false;
  //         AsyncStorage.getItem(NOTE_KEY).then((saved) => { if (cancelled) return; setText(saved ?? ""); setReady(true); });
  //         return () => { cancelled = true; };
  void setReady;

  // TODO 3: make `save` async: await AsyncStorage.setItem(NOTE_KEY, text); then setStatus("Saved").
  const save = () => {
    void AsyncStorage;
  };

  // TODO 4: make `clear` async: await AsyncStorage.removeItem(NOTE_KEY); setText(""); setStatus("").
  const clear = () => {
    setText("");
  };

  if (!ready) {
    return (
      <View style={styles.container}>
        <ActivityIndicator testID="loading" />
      </View>
    );
  }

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
