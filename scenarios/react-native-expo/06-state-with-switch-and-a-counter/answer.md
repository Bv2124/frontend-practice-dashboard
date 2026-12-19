# State with Switch and a counter

**React Native state is plain React state: `useState` holds the value, a `Switch` or `Pressable` changes it, and the UI is derived from it.** `Switch` is controlled with `value` + `onValueChange`.

## Analogy
The `Switch` is a **light switch on the wall** and `useState` is the **electricity meter** that records its position. The room (UI) only looks at the meter: flip the switch, the meter changes, and the room is re-drawn to match. The label "on" or "off" is not stored anywhere: it is read from the meter each time.

## Key points
- Hooks are identical to the web: `useState`, functional updates (`setVolume((v) => v + 1)`), derived values.
- `Switch` props: `value` (boolean), `onValueChange(newValue)`, `disabled`, `trackColor`, `thumbColor`. It is controlled: without updating `value` it snaps back.
- `onValueChange` passes the new boolean, so `onValueChange={setEnabled}` is enough.
- Derived UI: `enabled ? "on" : "off"` and `volume` limits are computed in render. No second state for the label.
- Limits are enforced with `disabled` (and ideally also in the handler: `Math.min(5, v + 1)`).
- `Pressable` needs a `Text` child, `onPress`, and `accessibilityRole="button"`.
- `accessibilityLabel` on a `Switch` names it for screen readers.
- Expo: this state is lost when the app closes. Persist with `@react-native-async-storage/async-storage` (`npx expo install ...`) or `expo-secure-store` for secrets.

## What to say in the interview
"The Switch is controlled: I keep a boolean in `useState`, pass it as `value` and update it from `onValueChange`, which already gives me the new boolean. The label text is derived from that boolean during render, so there is only one source of truth. For the counter I use the functional update form and disable the buttons at the limits, and when notifications are off I disable them too. To keep the setting across launches I would persist it with AsyncStorage."

## Common mistakes
- A `Switch` with `onValueChange` but no `value`: it flips back immediately.
- Treating `onValueChange` like a DOM event (`e.target.checked`).
- Storing the label (`"on"`) in state as well as the boolean, so the two get out of sync.
- `setVolume(volume + 1)` several times in one handler instead of the functional form.
- Disabling a button without changing its look.
- Forgetting the `Text` inside `Pressable`.

## Syntax cheat sheet
```jsx
const [enabled, setEnabled] = useState(true);
<Switch value={enabled} onValueChange={setEnabled} accessibilityLabel="Notifications" />
<Text>Notifications: {enabled ? "on" : "off"}</Text>
<Pressable onPress={() => setVolume((v) => Math.min(5, v + 1))} disabled={!enabled || volume >= 5}>
```
Why: one boolean drives the switch, the label and the disabled state.

## Common follow-up questions
- How would you save the toggle with AsyncStorage and load it on startup?
- Why is `Math.min(5, v + 1)` in the handler a good second line of defence?
- How would you move this state into a context or a store shared by several screens?
- How do you test a Switch with React Native Testing Library (`fireEvent(switch, "valueChange", true)`)?
