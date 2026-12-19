# AsyncStorage: persist a note

Finish `Note.jsx`: a one-note pad that **survives app restarts**. It reads the note from AsyncStorage when it mounts and writes it when the user presses Save. Tests are given in `Note.test.jsx`.

| Piece | Requirement |
|---|---|
| storage key | `NOTE_KEY` (`"note"`, exported) |
| before the value is read | show `ActivityIndicator` (`testID="loading"`), no input yet |
| after the read | a `TextInput` (placeholder `Write a note`) holding the saved text, or empty if nothing was saved |
| `Save` button | writes the current text to AsyncStorage, then shows `Saved` |
| `Clear` button | removes the key from AsyncStorage and empties the input |
| unmount mid-read | must not set state (cancel flag) |

## Syntax you need (React Native / Expo)

```jsx
import AsyncStorage from "@react-native-async-storage/async-storage";

await AsyncStorage.setItem("note", "hello");       // value MUST be a string
const saved = await AsyncStorage.getItem("note");  // string, or null if the key is missing
await AsyncStorage.removeItem("note");
await AsyncStorage.clear();                        // wipes everything (handy in tests)

<TextInput value={text} onChangeText={setText} placeholder="Write a note" />
<Pressable accessibilityRole="button" onPress={save}><Text>Save</Text></Pressable>
```

Differences from the web: `AsyncStorage` is **asynchronous** (a Promise on every call, so there is a "not read yet" moment), `TextInput` uses `onChangeText` (it gives you the string, not an event), and `Pressable` uses `onPress`. In this dashboard the package is an in-memory stand-in with the same API, so use `findBy*` / `waitFor` in tests.

## How it is checked

- a spinner shows until the stored value has been read
- a previously saved note appears in the input on mount
- with nothing saved the input is empty
- Save writes to AsyncStorage under `NOTE_KEY` and shows `Saved`
- Clear removes the key and empties the input
- a new mount (an "app restart") shows the saved note again
