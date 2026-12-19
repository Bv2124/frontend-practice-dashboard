import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

/**
 * WHAT:  A settings panel: a Switch for notifications and a volume counter with + / - buttons.
 * WHY:   Shows that hooks are the same as on the web, that Switch is a controlled component
 *        (value + onValueChange), and that UI text should be derived from state.
 * HOW:
 *   1. useState for the boolean and the number.
 *   2. Switch gets value + onValueChange (it passes the new boolean, so the setter fits).
 *   3. The "on" / "off" label is derived from the boolean in render.
 *   4. Pressable buttons use the functional update and are disabled at the limits.
 * EDGE CASES: volume stays within 0 to 5; no volume change while notifications are off.
 *
 * Expo side: persist the values with AsyncStorage (`npx expo install @react-native-async-storage/async-storage`).
 */
const MIN = 0;
const MAX = 5;

export default function SettingsPanel() {
  // STEP 1: same hooks as the web. Two small pieces of state.
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(2);

  return (
    <View style={styles.panel}>
      <View style={styles.row}>
        {/* STEP 3: derived text. COMMON MISTAKE: a second state for "on" / "off". */}
        <Text>Notifications: {enabled ? "on" : "off"}</Text>

        {/* STEP 2: controlled Switch. onValueChange gives the NEW boolean (no event object). */}
        {/* COMMON MISTAKE: value without onValueChange, or the other way round: it snaps back. */}
        <Switch value={enabled} onValueChange={setEnabled} accessibilityLabel="Notifications" />
      </View>

      <Text>Volume: {volume}</Text>

      <View style={styles.row}>
        {/* STEP 4: functional update (n => n - 1) and disabled at the limits. */}
        {/* INTERVIEW TIP: the guard in the handler (Math.max / Math.min) is a second defence. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Decrease"
          disabled={!enabled || volume <= MIN}
          onPress={() => setVolume((v) => Math.max(MIN, v - 1))}
          style={[styles.button, (!enabled || volume <= MIN) && styles.disabled]}
        >
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Increase"
          disabled={!enabled || volume >= MAX}
          onPress={() => setVolume((v) => Math.min(MAX, v + 1))}
          style={[styles.button, (!enabled || volume >= MAX) && styles.disabled]}
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { padding: 16, gap: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 12 },
  button: { backgroundColor: "#2563eb", width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  disabled: { opacity: 0.4 },
  buttonText: { color: "#ffffff", fontSize: 20, fontWeight: "bold" },
});
