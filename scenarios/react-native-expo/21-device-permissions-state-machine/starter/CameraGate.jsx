import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// `requestPermission()` resolves to "granted" | "denied" | "undetermined".
// `openSettings()` opens the app's system settings.
export default function CameraGate({ requestPermission, openSettings }) {
  // TODO 1: one status value: "idle" | "asking" | "granted" | "denied" (start at "idle").
  const status = "idle";

  async function handleAllow() {
    // TODO 2: setStatus("asking"), await requestPermission(), then
    //         "granted" -> setStatus("granted"), "denied" -> setStatus("denied"),
    //         "undetermined" -> back to "idle".
  }

  // TODO 3: render a different screen per status:
  //         granted -> <View testID="camera-preview"><Text>Camera is on</Text></View>
  //         denied  -> "Camera permission was denied" + explanation + an "Open settings" Pressable (onPress={openSettings})
  //         asking  -> "Waiting for your answer..." and the Allow button disabled
  if (status === "granted") return null;

  return (
    <View style={styles.box}>
      <Text>We need your camera to scan codes</Text>
      <Pressable accessibilityRole="button" onPress={handleAllow} style={styles.button}>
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
