# State with Switch and a counter

Finish `SettingsPanel` in `SettingsPanel.jsx`. A `Switch` turns notifications on and off, and a volume counter has `+` / `-` buttons. The tests in `SettingsPanel.test.jsx` are given.

| Action | Result |
|---|---|
| first render | text `Notifications: on`, the switch is on, text `Volume: 2` |
| toggle the switch | `Notifications: off`; toggle again, `Notifications: on` |
| press `Increase` | `Volume: 3` (at most **5**; at 5 the button is disabled) |
| press `Decrease` | `Volume: 1` (at least **0**; at 0 the button is disabled) |
| notifications off | both volume buttons are disabled |

## What is different from the web

| Web | React Native |
|---|---|
| `<input type="checkbox" checked onChange={(e) => set(e.target.checked)} />` | `<Switch value={on} onValueChange={set} />` |
| `<button onClick>` | `<Pressable onPress>` with a `Text` child |
| `disabled` on a button | `disabled` on `Pressable` (and style it) |
| `useState`, derived values | **identical**: hooks work the same |

`Switch` is the platform's own toggle (iOS UISwitch / Android Switch). You test the real thing with **Expo Go** on a phone.

## Syntax you need

```jsx
import { useState } from "react";
import { Switch, Pressable, Text, View } from "react-native";

function Demo() {
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  return (
    <View>
      <Switch value={on} onValueChange={setOn} accessibilityLabel="Enabled" />
      <Text>Enabled: {on ? "on" : "off"}</Text>
      <Pressable accessibilityRole="button" onPress={() => setN((v) => v + 1)}>
        <Text>Add</Text>
      </Pressable>
    </View>
  );
}
```

## How it is checked

- starts on with `Volume: 2`
- the switch toggles the derived text (`on` / `off`)
- `Increase` and `Decrease` change the volume and stop at 5 and 0
- turning notifications off disables both buttons
