import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

/**
 * WHAT:  A camera permission gate: idle, asking, granted and denied screens.
 * WHY:   Every device feature (camera, location, notifications) needs this flow. Interviewers
 *        look for: one state machine, a disabled button while asking, and a way out of "denied".
 * HOW:
 *   1. Keep ONE status string: "idle" | "asking" | "granted" | "denied".
 *   2. On press: set "asking", await the injected requestPermission(), map the answer.
 *   3. Render one screen per status.
 *   4. In "denied" offer an "Open settings" button that calls the injected openSettings().
 * EDGE CASES: "undetermined" returns to idle; the button is disabled while the dialog is open.
 * REAL APP: requestPermission comes from expo-camera `useCameraPermissions()` and openSettings
 *           from `Linking.openSettings()`. Injecting them keeps this component testable.
 */
export default function CameraGate({ requestPermission, openSettings }) {
  // STEP 1: one value instead of several booleans, so impossible combinations cannot exist.
  // Analogy: a traffic light shows exactly one colour at a time.
  const [status, setStatus] = useState("idle");

  // STEP 2: the transition idle -> asking -> (granted | denied | idle).
  async function handleAllow() {
    setStatus("asking");
    const result = await requestPermission();
    // COMMON MISTAKE: treating "undetermined" as "denied". The user may simply not have answered.
    setStatus(result === "undetermined" ? "idle" : result);
  }

  // STEP 3: one screen per state.
  if (status === "granted") {
    return (
      <View testID="camera-preview" style={styles.box}>
        <Text>Camera is on</Text>
      </View>
    );
  }

  if (status === "denied") {
    // STEP 4: a denied user is not a dead end. After canAskAgain is false the OS will never show
    // the dialog again, so explain and offer the Settings app.
    // INTERVIEW TIP: re-check the permission when the app becomes active again (AppState).
    return (
      <View style={styles.box}>
        <Text>Camera permission was denied</Text>
        <Text>Scanning codes needs the camera. You can turn it on in the system settings.</Text>
        <Pressable accessibilityRole="button" onPress={openSettings} style={styles.button}>
          <Text style={styles.buttonText}>Open settings</Text>
        </Pressable>
      </View>
    );
  }

  const asking = status === "asking";
  return (
    <View style={styles.box}>
      <Text>We need your camera to scan codes</Text>
      {asking && <Text>Waiting for your answer...</Text>}
      {/* COMMON MISTAKE: leaving the button enabled lets the user open a second system dialog. */}
      <Pressable accessibilityRole="button" disabled={asking} onPress={handleAllow} style={styles.button}>
        <Text style={styles.buttonText}>Allow camera</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, gap: 12 },
  button: { padding: 12, backgroundColor: "#336" },
  buttonText: { color: "#fff", textAlign: "center" },
});
