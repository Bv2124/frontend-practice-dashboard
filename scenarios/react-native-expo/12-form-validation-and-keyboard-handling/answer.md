# Form with validation and keyboard handling

**React Native forms are controlled `TextInput`s (`value` + `onChangeText`) plus a few device specific props: the return key, the keyboard type, refs to move focus, and `KeyboardAvoidingView` so the on screen keyboard never hides the fields.** Validation itself is plain JavaScript on the state.

## Analogy
A **paper form at a counter**. The clerk (`KeyboardAvoidingView`) slides your form up when someone puts a big tray (the keyboard) on the desk. The "Next" key is the clerk pointing at the next box. The stamp (submit) stays locked until every box is filled correctly, and the tray is taken away (`Keyboard.dismiss`) once you hand it in.

## Key points
- `onChangeText(text)` gives the string. `onChange` gives an event. Prefer `onChangeText`. There is no `<form>` element and no submit event: you write `handleSubmit` yourself.
- Derive errors from the values (`const emailError = !EMAIL.test(email) ? "..." : null`). Do not store `isValid` in state. Show an error once the field is touched (`onBlur`) so users are not scolded while typing the first letter.
- Disabled button: `disabled={!valid}` on `Pressable`. Guard `handleSubmit` too (`if (!valid) return`) because the Enter key in the last field also calls it.
- Focus chain: `ref` on the next input, `onSubmitEditing={() => nextRef.current?.focus()}`, `returnKeyType="next"`, and `"done"` on the last.
- Keyboard knobs: `keyboardType` (`email-address`, `numeric`), `autoCapitalize="none"`, `autoComplete` / `textContentType` for autofill, `secureTextEntry` for passwords.
- `KeyboardAvoidingView`: `behavior="padding"` on iOS; on Android the OS often resizes the window itself, so `"height"` or nothing (and `softwareKeyboardLayoutMode` in Expo `app.json`).
- `Keyboard.dismiss()` hides the keyboard (after submit, on tap outside). In a `ScrollView`, set `keyboardShouldPersistTaps="handled"` so the first tap on a button works while the keyboard is up.
- Same in Expo Go. For real forms, react-hook-form with `Controller` plus zod keeps this logic out of the component.
- Accessibility: `accessibilityRole="button"`, `accessibilityState={{ disabled }}`, and a label or placeholder for every input.

## What to say in the interview
"The inputs are controlled with `onChangeText`. I derive validity and error messages from the state, show errors after blur, and disable the button until the form is valid. For keyboard UX I set `returnKeyType` and chain focus with refs and `onSubmitEditing`, and the last field submits. The whole form sits in a `KeyboardAvoidingView` with `padding` on iOS and `height` on Android, and after submitting I call `Keyboard.dismiss()`. For bigger forms I would switch to react-hook-form and zod."

## Common mistakes
- Using `onChange` and reading `e.target.value` (that is the web pattern): use `onChangeText`.
- Storing `errors` and `isValid` in state and forgetting to update them: derive them.
- Validating on every keystroke before the user has finished the field.
- Using a state variable for the focused field instead of a ref (`focus()` is an imperative call).
- Not guarding `handleSubmit`, so the Enter key submits an invalid form while the button is disabled.
- A form near the bottom with no `KeyboardAvoidingView` or scroll view: the keyboard covers the submit button.
- Forgetting `keyboardShouldPersistTaps` in a `ScrollView`: the first tap only closes the keyboard.

## Syntax cheat sheet
```jsx
const emailRef = useRef(null);
const valid = !nameError && !emailError;

function handleSubmit() {
  if (!valid) return;
  Keyboard.dismiss();
  onSubmit({ name: name.trim(), email: email.trim() });
}

<KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
  <TextInput value={name} onChangeText={setName} returnKeyType="next" onSubmitEditing={() => emailRef.current?.focus()} />
  <TextInput ref={emailRef} value={email} onChangeText={setEmail} returnKeyType="done" onSubmitEditing={handleSubmit} />
  <Pressable disabled={!valid} onPress={handleSubmit}><Text>Sign up</Text></Pressable>
</KeyboardAvoidingView>
```
Why: refs for focus, derived values for validity, one handler for button and return key.

## Common follow-up questions
- How do you scroll the focused input into view in a long form?
- How would you do async validation (is the email already taken) without blocking typing?
- What is the difference between controlled and uncontrolled inputs in React Native (`defaultValue`)?
- How do you handle password managers and autofill (`textContentType`, `autoComplete`)?
