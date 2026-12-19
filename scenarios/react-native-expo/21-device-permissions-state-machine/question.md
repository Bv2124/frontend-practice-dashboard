# Device permissions: a state machine

Finish `CameraGate` in `CameraGate.jsx`. It asks for camera permission and shows a different screen for each state. The component gets two **injected functions** (so it works without a phone and is easy to test):

- `requestPermission()` returns a promise of `"granted"`, `"denied"` or `"undetermined"`
- `openSettings()` opens the app's system settings

The tests in `CameraGate.test.jsx` are given.

| State | What is shown |
|---|---|
| `idle` | text `We need your camera to scan codes` and a button `Allow camera` |
| `asking` | text `Waiting for your answer...`, the `Allow camera` button is **disabled** |
| `granted` | an element with testID `camera-preview` containing `Camera is on`, no `Allow camera` button |
| `denied` | text `Camera permission was denied` + a short explanation, and a button `Open settings` that calls `openSettings()` |
| result `undetermined` | back to `idle` (the user may try again) |

`requestPermission` must be called exactly once per press.

## Syntax you need

```jsx
const [status, setStatus] = useState("idle");          // "idle" | "asking" | "granted" | "denied"

async function handleAllow() {
  setStatus("asking");
  const result = await requestPermission();           // "granted" | "denied" | "undetermined"
  setStatus(result === "undetermined" ? "idle" : result);
}

<Pressable accessibilityRole="button" disabled={status === "asking"} onPress={handleAllow}>
  <Text>Allow camera</Text>
</Pressable>
```

## How it is checked

- the idle screen has the `Allow camera` button and no preview
- while the request is pending the button is disabled and the waiting text shows
- `granted` shows the preview and hides the button
- `denied` shows the explanation and `Open settings` calls `openSettings` once
- `undetermined` returns to the idle screen
