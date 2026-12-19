import { useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from "react-native";

/**
 * WHAT:  A signup form with inline validation, a focus chain and keyboard handling.
 * WHY:   Forms are the most common real screen. Interviewers look for controlled inputs,
 *        derived validation, refs for focus, KeyboardAvoidingView and Keyboard.dismiss.
 * HOW:
 *   1. Controlled TextInputs with onChangeText; `touched` flags set on blur.
 *   2. Derive the error messages and `valid` from the values (no extra state).
 *   3. onSubmitEditing: Name focuses Email through a ref, Email submits.
 *   4. handleSubmit guards on `valid`, dismisses the keyboard, calls onSubmit.
 *   5. KeyboardAvoidingView keeps the form above the keyboard (behavior per platform).
 * EDGE CASES: values are trimmed; Enter in the last field cannot submit an invalid form.
 */
const EMAIL = /^\S+@\S+\.\S+$/;

export default function SignupForm({ onSubmit = () => {} }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  // STEP 1: show an error only after the user left the field (touched).
  const [touched, setTouched] = useState({ name: false, email: false });
  // A ref is for imperative calls like focus(). Changing it never re-renders.
  const emailRef = useRef(null);

  // STEP 2: derive, do not store. Errors and `valid` are always in sync with the values.
  // COMMON MISTAKE: keeping `isValid` in state and forgetting to update it.
  const nameError = name.trim().length < 2 ? "Name must be at least 2 characters" : null;
  const emailError = EMAIL.test(email.trim()) ? null : "Enter a valid email";
  const valid = !nameError && !emailError;

  // STEP 4: used by the button AND the return key of the last field.
  function handleSubmit() {
    // INTERVIEW TIP: the guard matters, the Enter key can call this while the button is disabled.
    if (!valid) return;
    Keyboard.dismiss();
    onSubmit({ name: name.trim(), email: email.trim() });
  }

  return (
    // STEP 5: padding on iOS, height on Android (Android often resizes the window itself).
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.form}>
      <TextInput
        placeholder="Name"
        value={name}
        // onChangeText gives the string. (onChange gives an event, that is the web habit.)
        onChangeText={setName}
        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        returnKeyType="next"
        // STEP 3: the return key moves focus to the next field.
        onSubmitEditing={() => emailRef.current?.focus()}
        style={styles.input}
      />
      {touched.name && nameError && <Text style={styles.error}>{nameError}</Text>}

      <TextInput
        ref={emailRef}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        keyboardType="email-address"
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        style={styles.input}
      />
      {touched.email && emailError && <Text style={styles.error}>{emailError}</Text>}

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !valid }}
        disabled={!valid}
        onPress={handleSubmit}
        style={[styles.button, !valid && styles.buttonDisabled]}
      >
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
  buttonDisabled: { backgroundColor: "rgb(200, 200, 200)" },
});
