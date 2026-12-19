import { useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from "react-native";

const EMAIL = /^\S+@\S+\.\S+$/;

export default function SignupForm({ onSubmit = () => {} }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false });
  const emailRef = useRef(null);

  // TODO 1: derive the errors and `valid` from the values (no extra state):
  //         nameError  = name.trim().length < 2 ? "Name must be at least 2 characters" : null
  //         emailError = EMAIL.test(email.trim()) ? null : "Enter a valid email"
  //         valid      = !nameError && !emailError
  const nameError = null;
  const emailError = null;
  const valid = true;

  function handleSubmit() {
    // TODO 2: if the form is not valid, return. Otherwise call Keyboard.dismiss()
    //         and onSubmit({ name: name.trim(), email: email.trim() }).
  }

  return (
    // TODO 3: behavior should be "padding" on iOS and "height" otherwise: Platform.OS === "ios" ? ... : ...
    <KeyboardAvoidingView style={styles.form}>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        // TODO 4: returnKeyType="next" and onSubmitEditing={() => emailRef.current?.focus()}
        style={styles.input}
      />
      {touched.name && nameError && <Text style={styles.error}>{nameError}</Text>}

      <TextInput
        // TODO 5: attach the ref (ref={emailRef}), add returnKeyType="done" and onSubmitEditing={handleSubmit}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      {touched.email && emailError && <Text style={styles.error}>{emailError}</Text>}

      {/* TODO 6: disable the button while the form is invalid:
          disabled={!valid} and accessibilityState={{ disabled: !valid }} */}
      <Pressable accessibilityRole="button" onPress={handleSubmit} style={styles.button}>
        <Text>Sign up</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16 },
  input: { borderWidth: 1, borderColor: "rgb(180, 180, 180)", padding: 8, marginBottom: 4 },
  error: { color: "rgb(200, 0, 0)", marginBottom: 8 },
  button: { padding: 12, marginTop: 8, backgroundColor: "rgb(0, 122, 255)" },
});
