import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

const MIN = 0;
const MAX = 5;

export default function SettingsPanel() {
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(2);

  return (
    <View style={styles.panel}>
      <View style={styles.row}>
        {/* TODO 1: derive the text from the state: Notifications: {enabled ? "on" : "off"} */}
        <Text>Notifications: on</Text>

        {/* TODO 2: make the Switch controlled: value={enabled} onValueChange={setEnabled} */}
        <Switch accessibilityLabel="Notifications" />
      </View>

      {/* TODO 3: show the real volume: Volume: {volume} */}
      <Text>Volume: 2</Text>

      <View style={styles.row}>
        {/* TODO 4: Decrease: onPress={() => setVolume((v) => Math.max(MIN, v - 1))}
                    and disabled={!enabled || volume <= MIN} */}
        <Pressable accessibilityRole="button" accessibilityLabel="Decrease" style={styles.button}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
        {/* TODO 5: Increase: onPress={() => setVolume((v) => Math.min(MAX, v + 1))}
                    and disabled={!enabled || volume >= MAX} */}
        <Pressable accessibilityRole="button" accessibilityLabel="Increase" style={styles.button}>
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
