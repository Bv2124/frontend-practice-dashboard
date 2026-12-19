import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

const MAX = 12;

export default function SignInForm({ onSubmit }) {
  // The username lives in state. The setter is `setUsername`.
  const [username, setUsername] = useState("");

  return (
    <View style={styles.form}>
      {/* TODO 1: make this input controlled: value={username} and onChangeText={setUsername}
                  (note: onChangeText gives you the string, not an event).
          TODO 2: limit it with maxLength={MAX}.
          TODO 3: call onSubmit(username) from onSubmitEditing (the return key). */}
      <TextInput style={styles.input} placeholder="Username" />

      {/* TODO 4: show the counter derived from the state: {username.length}/{MAX} instead of the fixed text. */}
      <Text style={styles.counter}>0/12</Text>

      {/* TODO 5: hide the characters with secureTextEntry and open the number keyboard with keyboardType="numeric". */}
      <TextInput style={styles.input} placeholder="PIN" maxLength={4} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16 },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 10, marginBottom: 4 },
  counter: { alignSelf: "flex-end", color: "#6b7280", marginBottom: 12 },
});
