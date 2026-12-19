import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

/**
 * WHAT:  A sign in form with a controlled username (counter, maxLength, submit on return)
 *        and a masked numeric PIN field.
 * WHY:   TextInput is where web developers trip first: onChangeText gives a string,
 *        there is no <form>, and the keyboard is configured with props.
 * HOW:
 *   1. useState holds the username. The field is controlled: value + onChangeText.
 *   2. The counter is derived from username.length (no extra state).
 *   3. The PIN uses secureTextEntry and keyboardType="numeric".
 *   4. onSubmitEditing (the return key) calls the onSubmit prop with the username.
 * EDGE CASES: maxLength caps the text; the counter must never exceed 12.
 *
 * Expo side: nothing to install. For big forms add react-hook-form with Controller.
 */
const MAX = 12;

export default function SignInForm({ onSubmit }) {
  // STEP 1: state is the single source of truth for the username.
  const [username, setUsername] = useState("");

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder="Username"
        // STEP 2: controlled = value from state + onChangeText as the setter.
        // COMMON MISTAKE: onChange={(e) => setUsername(e.target.value)}: there is no e.target.value here.
        value={username}
        onChangeText={setUsername}
        maxLength={MAX}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
        // STEP 4: return / done key. INTERVIEW TIP: this is the RN replacement for form submit.
        onSubmitEditing={() => onSubmit(username)}
      />

      {/* STEP 3: derived value. Computed every render, never stored in state. */}
      <Text style={styles.counter}>
        {username.length}/{MAX}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="PIN"
        secureTextEntry
        keyboardType="numeric"
        maxLength={4}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16 },
  input: { borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, padding: 10, marginBottom: 4 },
  counter: { alignSelf: "flex-end", color: "#6b7280", marginBottom: 12 },
});
