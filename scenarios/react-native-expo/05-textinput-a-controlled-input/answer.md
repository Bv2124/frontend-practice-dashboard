# TextInput: a controlled input

**A controlled `TextInput` takes `value` from state and updates it in `onChangeText`, which hands you the new string directly.** Keyboard type, masking and the return key are all props.

## Analogy
A controlled input is a **dictation to a secretary**: everything you say (`onChangeText`) is written on the secretary's pad (state), and what shows on screen is always read back from the pad (`value`). If the pad says nothing, nothing is shown, whatever you say.

## Key points
- Controlled: `value={text}` + `onChangeText={setText}`. The state is the single source of truth.
- `onChangeText` receives a string. The raw event is `onChange` (`e.nativeEvent.text`), rarely needed.
- Uncontrolled: `defaultValue` and a ref. Use it for simple one shot inputs.
- Derived data (character counter, validity) is calculated from the state during render, never stored separately.
- `secureTextEntry` masks the text. `keyboardType` ("default", "numeric", "email-address", "phone-pad"). `autoCapitalize`, `autoCorrect`, `autoComplete` and `textContentType` improve the experience and password manager support.
- `returnKeyType` ("done", "search", "next") changes the key label. `onSubmitEditing` runs when it is pressed. `blurOnSubmit` (default for single line) closes the keyboard.
- `placeholder` + `placeholderTextColor`. Multi line: `multiline` and `numberOfLines`.
- Keyboard covering the field? Wrap the screen in `KeyboardAvoidingView` and dismiss with `Keyboard.dismiss()`.
- Expo: the same `TextInput` works in Expo Go, no extra package. Forms often add `react-hook-form` (it supports React Native through `Controller`).

## What to say in the interview
"I make inputs controlled: `value` from `useState` and `onChangeText` as the setter, since it already gives me the string. Things like the character counter are derived from the state during render. I pick the right `keyboardType`, `secureTextEntry` for secrets, `autoCapitalize` and `autoComplete` for the field, and handle the return key with `onSubmitEditing`. For longer forms I would use react-hook-form with `Controller`, and wrap the screen in `KeyboardAvoidingView`."

## Common mistakes
- `onChange={(e) => setText(e.target.value)}` (there is no `e.target.value` on native).
- Passing `value` without `onChangeText`: the field looks frozen.
- Storing the counter or `isValid` in state instead of deriving it.
- Forgetting `autoCapitalize="none"` on emails and usernames.
- Not handling the keyboard (fields hidden behind it on small phones).
- Using `onPress` on a form submit instead of `onSubmitEditing` for the return key.

## Syntax cheat sheet
```jsx
<TextInput value={pin} onChangeText={setPin} secureTextEntry keyboardType="numeric" maxLength={4} />
<TextInput value={name} onChangeText={setName} onSubmitEditing={() => submit(name)} returnKeyType="done" />
<Text>{name.length}/12</Text>
```
Why: the setter itself is a valid `onChangeText` because it receives the new string.

## Common follow-up questions
- What changes for a multiline input (height, `textAlignVertical`)?
- How would you debounce a search box (`useDeferredValue`, `setTimeout`)?
- How do you focus the next field on submit (`ref`, `.focus()`)?
- How do you validate a form on blur (`onBlur`) and show an error `Text`?
