# Form with validation and keyboard handling

Finish `SignupForm` in `SignupForm.jsx`: two `TextInput`s (name, email), inline validation, a submit button that is disabled until the form is valid, and proper keyboard behaviour. The tests in `SignupForm.test.jsx` are given. The component takes an `onSubmit` prop.

| Requirement | Detail |
|---|---|
| validation | name: at least 2 characters after trimming. email: must look like `a@b.c` |
| inline errors | shown **after the field loses focus** (touched): `Name must be at least 2 characters`, `Enter a valid email`. They disappear when the value is fixed |
| submit button | `Sign up`, `disabled` (aria-disabled) until both fields are valid |
| focus chain | pressing the keyboard's return key (`onSubmitEditing`) in **Name** moves focus to **Email** (use a ref). In **Email** it submits |
| on submit | `Keyboard.dismiss()` then `onSubmit({ name, email })` with trimmed values |
| `KeyboardAvoidingView` | wraps the form: `behavior="padding"` on iOS, `"height"` on Android |

## Syntax you need

```jsx
import { useRef, useState } from "react";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, Text, TextInput } from "react-native";

const emailRef = useRef(null);

<KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
  <TextInput
    placeholder="Name"
    value={name}
    onChangeText={setName}                       // gives the STRING, not an event
    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
    returnKeyType="next"                         // the key says "Next"
    onSubmitEditing={() => emailRef.current?.focus()}
  />
  <TextInput ref={emailRef} keyboardType="email-address" autoCapitalize="none" returnKeyType="done" onSubmitEditing={handleSubmit} />
  <Pressable accessibilityRole="button" disabled={!valid} onPress={handleSubmit}><Text>Sign up</Text></Pressable>
</KeyboardAvoidingView>
```

**Expo:** the same code runs in Expo Go. For a form that scrolls, put it in a `ScrollView` with `keyboardShouldPersistTaps="handled"`. On Android, `app.json` has `android.softwareKeyboardLayoutMode` (`"resize"` or `"pan"`) which decides what the OS does with the keyboard.

> Test runner note: `KeyboardAvoidingView` renders a plain `View` on web. The test wraps it to read the `behavior` prop. The tests set `Platform.OS` and restore it afterwards.

## How it is checked

- the button starts disabled and becomes enabled only when both values are valid
- leaving an invalid field shows its inline error, fixing it removes the error
- pressing Enter in Name focuses Email
- clicking Sign up (or Enter in Email) calls `Keyboard.dismiss` and `onSubmit` with trimmed values; an invalid form never submits
- `KeyboardAvoidingView` gets `behavior="padding"` on iOS and `"height"` on Android
