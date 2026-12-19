# TextInput: a controlled input

Finish `SignInForm` in `SignInForm.jsx`. It has a username field, a PIN field and a character counter. The tests in `SignInForm.test.jsx` are given.

| Field | Requirement |
|---|---|
| Username | placeholder `Username`, **controlled** (`value` + `onChangeText`), `maxLength={12}` |
| Counter | a `Text` under the username showing `0/12`, then `5/12` after typing `alice` |
| PIN | placeholder `PIN`, hidden characters (`secureTextEntry`), number keyboard (`keyboardType="numeric"`) |
| Submit | pressing return / Enter in the username field calls `onSubmit(username)` once (`onSubmitEditing`) |

## What is different from the web

| Web | React Native |
|---|---|
| `<input onChange={(e) => set(e.target.value)} />` | `<TextInput onChangeText={set} />` (you get the string) |
| `<input type="password">` | `secureTextEntry` |
| `<input type="number" inputMode="numeric">` | `keyboardType="numeric"` |
| `<input maxLength>` | `maxLength` (same name) |
| Enter in a form submits | `onSubmitEditing` (the return key) |
| `<label>` | a `Text` above, plus `accessibilityLabel` |

On a real phone: use `returnKeyType="done"`, `autoCapitalize="none"` and `autoCorrect={false}` for usernames. With Expo Go the on-screen keyboard is the real one.

## Syntax you need

```jsx
import { useState } from "react";
import { TextInput, Text, View } from "react-native";

function Name() {
  const [name, setName] = useState("");
  return (
    <View>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        maxLength={20}
        onSubmitEditing={() => console.log(name)}
      />
      <Text>{name.length}/20</Text>
    </View>
  );
}
```

## How it is checked

- typing updates the field (controlled) and the counter shows `5/12`
- the field cannot take more than 12 characters
- the PIN field is masked and numeric
- Enter in the username calls `onSubmit("alice")`
