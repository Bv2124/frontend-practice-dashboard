# Device permissions: a state machine

**Camera, location, notifications and the photo library are guarded by runtime permissions that the user can grant, deny, or leave undecided.** Model the flow as a small state machine (`idle -> asking -> granted | denied`) and render one screen per state.

## Analogy
A permission is a **night club bouncer**. You can ask to come in (`asking`); he says yes (`granted`), no (`denied`), or "come back later" (`undetermined`). Once he says "no" with a firm face (`canAskAgain: false`) asking again is pointless: you must go to the manager (the system **Settings** app).

## Key points
- One `status` string (`idle | asking | granted | denied`) is better than several booleans: impossible combinations such as "granted and denied" cannot exist.
- The system dialog is shown by the OS, not by your component. You only call a function and wait for a promise.
- **expo-camera**: `const [permission, requestPermission] = useCameraPermissions();` where `permission` is `null` while loading, then `{ granted, canAskAgain, status, expires }`. `requestPermission()` shows the dialog.
- **expo-location**: `const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();` (and `requestBackgroundPermissionsAsync` for background). `getForegroundPermissionsAsync()` reads without asking.
- **`canAskAgain`**: after the user denies twice (iOS: once), the OS will not show the dialog again. `requestPermission` resolves immediately with `denied` and `canAskAgain: false`. Show an explanation plus a button calling `Linking.openSettings()`.
- Explain WHY before the system dialog ("a pre-prompt"): users who understand the reason grant more often. Do not ask on app start without context.
- Declare usage text in `app.json`: iOS `infoPlist.NSCameraUsageDescription`, Android `permissions: ["CAMERA"]` (config plugins for expo-camera set these for you).
- When the user comes back from Settings, re-check the permission on `AppState` `"active"`.
- Inject `requestPermission` and `openSettings` as props: the component is testable without native modules (in a real project mock `expo-camera` in jest-expo).

## What to say in the interview
"I treat permissions as a state machine with one `status` value: idle, asking, granted, denied. I ask in response to a user action, with an explanation first. The button is disabled while the OS dialog is open. If it is denied and `canAskAgain` is false, I explain what is lost and offer `Linking.openSettings()`, and I re-check when the app becomes active again. I inject the request function so the component is easy to test."

## Common mistakes
- Asking for every permission at app launch, without context.
- Using several booleans (`isGranted`, `isDenied`, `isLoading`) that can disagree.
- Letting the user press the button twice while the dialog is open.
- A dead end after denial: no explanation and no way to open Settings.
- Treating `undetermined` as `denied` (the user might not have answered yet).
- Forgetting the `NSCameraUsageDescription` string (iOS crashes or rejects the build).

## Syntax cheat sheet
```jsx
// expo-camera
const [permission, requestPermission] = useCameraPermissions();
if (!permission) return <Spinner />;
if (!permission.granted) return <Button onPress={requestPermission} title="Allow camera" />;

// expo-location
const { status, canAskAgain } = await Location.requestForegroundPermissionsAsync();

// open the system settings (react-native)
import { Linking } from "react-native";
Linking.openSettings();

// the state machine used in this exercise
const [status, setStatus] = useState("idle");
setStatus("asking");
const result = await requestPermission();
setStatus(result === "undetermined" ? "idle" : result);
```

## Common follow-up questions
- What is `canAskAgain` and why does it matter on Android after two denials?
- iOS vs Android: when is the system dialog shown, and when is it silent?
- How do you handle "While using the app" vs "Always" location permission?
- How would you test the component without a device?
