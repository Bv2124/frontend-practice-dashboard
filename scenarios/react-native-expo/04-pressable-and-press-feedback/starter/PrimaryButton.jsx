import { Pressable, StyleSheet, Text } from "react-native";

export default function PrimaryButton({ title, onPress, disabled = false }) {
  return (
    // TODO 1: wire the tap: onPress={onPress} and disabled={disabled}.
    // TODO 2: make it a button for screen readers: accessibilityRole="button"
    //         and accessibilityState={{ disabled }}.
    // TODO 3: style must be a FUNCTION of pressed:
    //         style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.disabled]}
    <Pressable style={styles.button}>
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: "#2563eb", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, alignItems: "center" },
  pressed: { backgroundColor: "#1d4ed8" },
  disabled: { opacity: 0.4 },
  label: { color: "#ffffff", fontWeight: "bold" },
});
